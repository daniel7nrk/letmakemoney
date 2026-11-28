package com.example.data

import org.json.JSONArray
import org.json.JSONObject
import java.text.SimpleDateFormat
import java.util.Locale

/**
 * Parses exported PromptPay CSV and JSON transaction files (from Android or Web)
 * into Room [TransactionEntity] instances for clean upsert/import.
 */
object TransactionImportParser {

    fun parse(rawContent: String, defaultCurrency: String = "RWF"): List<TransactionEntity> {
        val cleaned = rawContent.removePrefix("\uFEFF").trim()
        if (cleaned.isEmpty()) return emptyList()

        return if (cleaned.startsWith("{") || cleaned.startsWith("[")) {
            parseJson(cleaned, defaultCurrency)
        } else {
            parseCsv(cleaned, defaultCurrency)
        }
    }

    fun parseCsv(csvContent: String, defaultCurrency: String = "RWF"): List<TransactionEntity> {
        val lines = csvContent.removePrefix("\uFEFF")
            .lines()
            .filter { it.isNotBlank() }
        if (lines.size < 2) return emptyList()

        val headers = parseCsvLine(lines[0]).map { it.trim().lowercase(Locale.US) }
        val result = mutableListOf<TransactionEntity>()

        for (i in 1 until lines.size) {
            val cols = parseCsvLine(lines[i])
            if (cols.isEmpty() || cols.all { it.isBlank() }) continue

            val row = mutableMapOf<String, String>()
            headers.forEachIndexed { idx, header ->
                row[header] = cols.getOrNull(idx)?.trim() ?: ""
            }

            val idVal = parseId(row["id"])
            val dateMs = parseDateToEpochMillis(row["date"])
            val merchant = (row["merchant"] ?: row["merchant / description"] ?: row["description"] ?: "Unknown").ifBlank { "Unknown" }
            val description = (row["description"] ?: merchant).ifBlank { merchant }
            val category = (row["category"] ?: "Uncategorized").ifBlank { "Uncategorized" }
            val source = (row["source"] ?: "MANUAL").ifBlank { "MANUAL" }.uppercase(Locale.US)
            val status = (row["status"] ?: "CONFIRMED").ifBlank { "CONFIRMED" }.uppercase(Locale.US)
            val amount = row["amount"]?.replace(",", "")?.toDoubleOrNull() ?: 0.0
            val currency = (row["currency"] ?: defaultCurrency).ifBlank { defaultCurrency }
            val fee = row["fee"]?.replace(",", "")?.toDoubleOrNull() ?: 0.0
            val feeCategory = (row["feecategory"] ?: row["fee_category"] ?: "Transaction Fee").ifBlank { "Transaction Fee" }

            result.add(
                TransactionEntity(
                    id = idVal,
                    amount = amount,
                    currency = currency,
                    dateEpochMillis = dateMs,
                    description = description,
                    merchant = merchant,
                    category = category,
                    fee = fee,
                    feeCategory = feeCategory,
                    source = source,
                    status = status,
                    isSynced = false,
                    updatedAtEpochMillis = System.currentTimeMillis()
                )
            )
        }

        return result
    }

    fun parseJson(jsonContent: String, defaultCurrency: String = "RWF"): List<TransactionEntity> {
        val array: JSONArray = if (jsonContent.trimStart().startsWith("[")) {
            JSONArray(jsonContent)
        } else {
            val root = JSONObject(jsonContent)
            root.optJSONArray("transactions") ?: return emptyList()
        }

        val result = mutableListOf<TransactionEntity>()
        for (i in 0 until array.length()) {
            val obj = array.optJSONObject(i) ?: continue
            val rawId = obj.opt("id")?.toString()
            val idVal = parseId(rawId)
            val dateMs = if (obj.has("dateEpochMillis")) {
                obj.optLong("dateEpochMillis", System.currentTimeMillis())
            } else {
                parseDateToEpochMillis(obj.optString("date", ""))
            }
            val merchant = obj.optString("merchant", "").ifBlank { "Unknown" }
            val description = obj.optString("description", merchant).ifBlank { merchant }
            val category = obj.optString("category", "Uncategorized").ifBlank { "Uncategorized" }
            val source = obj.optString("source", "MANUAL").ifBlank { "MANUAL" }.uppercase(Locale.US)
            val status = obj.optString("status", "CONFIRMED").ifBlank { "CONFIRMED" }.uppercase(Locale.US)
            val amount = obj.optDouble("amount", 0.0)
            val currency = obj.optString("currency", defaultCurrency).ifBlank { defaultCurrency }
            val fee = obj.optDouble("fee", 0.0)
            val feeCategory = obj.optString("feeCategory", obj.optString("fee_category", "Transaction Fee"))
                .ifBlank { "Transaction Fee" }

            result.add(
                TransactionEntity(
                    id = idVal,
                    amount = amount,
                    currency = currency,
                    dateEpochMillis = dateMs,
                    description = description,
                    merchant = merchant,
                    category = category,
                    fee = fee,
                    feeCategory = feeCategory,
                    source = source,
                    status = status,
                    notes = obj.optString("notes", ""),
                    paymentMethod = obj.optString("paymentMethod", "Mobile Money"),
                    isRecurring = obj.optBoolean("isRecurring", false),
                    isSynced = false,
                    updatedAtEpochMillis = System.currentTimeMillis()
                )
            )
        }
        return result
    }

    internal fun parseCsvLine(line: String): List<String> {
        val result = mutableListOf<String>()
        val current = StringBuilder()
        var inQuotes = false
        var i = 0
        while (i < line.length) {
            val ch = line[i]
            if (ch == '"') {
                if (inQuotes && i + 1 < line.length && line[i + 1] == '"') {
                    current.append('"')
                    i++
                } else {
                    inQuotes = !inQuotes
                }
            } else if (ch == ',' && !inQuotes) {
                result.add(current.toString())
                current.clear()
            } else {
                current.append(ch)
            }
            i++
        }
        result.add(current.toString())
        return result
    }

    private fun parseId(raw: String?): Long {
        val trimmed = raw?.trim().orEmpty()
        if (trimmed.isEmpty()) return 0L
        return trimmed.toLongOrNull()
            ?: trimmed.removePrefix("tx_").toLongOrNull()
            ?: kotlin.math.abs(trimmed.hashCode().toLong()).coerceAtLeast(1L)
    }

    internal fun parseDateToEpochMillis(raw: String?): Long {
        val trimmed = raw?.trim().orEmpty()
        if (trimmed.isEmpty()) return System.currentTimeMillis()
        trimmed.toLongOrNull()?.let { return it }

        val formats = listOf(
            "yyyy-MM-dd HH:mm:ss",
            "yyyy-MM-dd'T'HH:mm:ss'Z'",
            "yyyy-MM-dd'T'HH:mm:ss.SSS'Z'",
            "yyyy-MM-dd'T'HH:mm:ss",
            "yyyy-MM-dd"
        )
        for (pattern in formats) {
            try {
                val sdf = SimpleDateFormat(pattern, Locale.US)
                val parsed = sdf.parse(trimmed)
                if (parsed != null) return parsed.time
            } catch (_: Exception) {
            }
        }
        return System.currentTimeMillis()
    }
}

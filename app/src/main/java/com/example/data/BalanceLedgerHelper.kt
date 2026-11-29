package com.example.data

import android.content.Context
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import kotlin.math.abs

object BalanceLedgerHelper {
    private const val PREFS_NAME = "promptpay_balance_prefs"
    private const val KEY_MOMO_INIT = "momo_init"
    private const val KEY_BK_INIT = "bk_init"
    private const val KEY_HAS_MANUAL_INIT = "has_manual_init"
    private const val KEY_TRACKING_START_MS = "tracking_start_ms"

    data class BalanceConfig(
        val momoInit: Double = 0.0,
        val bkInit: Double = 0.0,
        val hasManualInit: Boolean = false,
        val trackingStartMs: Long = 0L
    )

    data class BalanceResult(
        val value: Double,
        val source: String
    )

    fun todayMidnightMillis(): Long {
        return Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }.timeInMillis
    }

    fun getConfig(context: Context): BalanceConfig {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        var trackingStart = prefs.getLong(KEY_TRACKING_START_MS, 0L)
        if (trackingStart == 0L) {
            trackingStart = todayMidnightMillis()
            prefs.edit().putLong(KEY_TRACKING_START_MS, trackingStart).apply()
        }
        return BalanceConfig(
            momoInit = java.lang.Double.longBitsToDouble(prefs.getLong(KEY_MOMO_INIT, java.lang.Double.doubleToRawLongBits(0.0))),
            bkInit = java.lang.Double.longBitsToDouble(prefs.getLong(KEY_BK_INIT, java.lang.Double.doubleToRawLongBits(0.0))),
            hasManualInit = prefs.getBoolean(KEY_HAS_MANUAL_INIT, false),
            trackingStartMs = trackingStart
        )
    }

    fun saveConfig(context: Context, momoInit: Double, bkInit: Double) {
        val prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
        val existingStart = prefs.getLong(KEY_TRACKING_START_MS, 0L).let { if (it == 0L) todayMidnightMillis() else it }
        prefs.edit()
            .putLong(KEY_MOMO_INIT, java.lang.Double.doubleToRawLongBits(momoInit))
            .putLong(KEY_BK_INIT, java.lang.Double.doubleToRawLongBits(bkInit))
            .putBoolean(KEY_HAS_MANUAL_INIT, true)
            .putLong(KEY_TRACKING_START_MS, existingStart)
            .apply()
    }

    fun formatLocalDateKey(millis: Long): String {
        val sdf = SimpleDateFormat("yyyy-MM-dd", Locale.US)
        return sdf.format(Date(millis))
    }

    fun getTxWallet(tx: TransactionEntity): String {
        val src = tx.source.uppercase(Locale.US)
        val merch = tx.merchant.lowercase(Locale.US)
        val method = tx.paymentMethod.lowercase(Locale.US)
        return if (src == "BK" || merch.contains("bk") || method.contains("bk") || method.contains("bank of kigali")) {
            "BK"
        } else {
            "MOMO"
        }
    }

    fun isInflowTx(tx: TransactionEntity): Boolean {
        val cat = tx.category.lowercase(Locale.US)
        val desc = tx.description.lowercase(Locale.US)
        return cat.contains("inflow") ||
            cat.contains("income") ||
            cat.contains("salary") ||
            cat.contains("credit") ||
            cat.contains("deposit") ||
            desc.contains("has been credited")
    }

    fun getWalletNetDelta(tx: TransactionEntity): Double {
        val amt = abs(tx.amount)
        val fee = abs(tx.fee)
        return if (isInflowTx(tx)) amt else -(amt + fee)
    }

    private val balanceRegex = Regex(
        """(?:new\s*balance|avl\s*bal(?:ance)?|balance|bal)\s*[:=]?\s*([0-9][0-9,\s.]*)\s*(?:rwf|ugx|kes|tzs|cdf)?""",
        RegexOption.IGNORE_CASE
    )

    fun extractBalanceFromText(text: String): Double? {
        if (text.isBlank()) return null
        val match = balanceRegex.find(text) ?: return null
        val raw = match.groupValues.getOrNull(1)?.replace(",", "")?.replace(" ", "") ?: return null
        return raw.toDoubleOrNull()
    }

    fun getWalletBalanceAt(
        wallet: String,
        cutoffMs: Long,
        isMidnightStart: Boolean,
        transactions: List<TransactionEntity>,
        snapshots: Map<String, BalanceSnapshotEntity>,
        config: BalanceConfig
    ): BalanceResult {
        val dayKey = formatLocalDateKey(cutoffMs)
        if (isMidnightStart) {
            val snap = snapshots[dayKey]
            if (snap != null) {
                val valAmt = if (wallet == "BK") snap.bkBalance else snap.momoBalance
                return BalanceResult(valAmt, snap.source)
            }
        }

        if (cutoffMs < config.trackingStartMs) {
            return BalanceResult(0.0, "Pre-tracking")
        }

        val newTxs = transactions
            .filter { getTxWallet(it) == wallet && it.dateEpochMillis in config.trackingStartMs..cutoffMs }
            .sortedBy { it.dateEpochMillis }

        var anchorBal: Double? = null
        var anchorMs = Long.MIN_VALUE
        for (tx in newTxs) {
            val parsed = extractBalanceFromText("${tx.description} ${tx.notes}")
            if (parsed != null) {
                anchorBal = parsed
                anchorMs = tx.dateEpochMillis
            }
        }

        if (anchorBal != null) {
            var bal = anchorBal
            for (tx in newTxs) {
                if (tx.dateEpochMillis > anchorMs) {
                    bal += getWalletNetDelta(tx)
                }
            }
            return BalanceResult(bal, "SMS / Calc")
        }

        val initVal = if (wallet == "BK") config.bkInit else config.momoInit
        var bal = initVal
        for (tx in newTxs) {
            bal += getWalletNetDelta(tx)
        }
        return BalanceResult(bal, if (config.hasManualInit) "Manual Init" else "00:00 Auto")
    }

    suspend fun ensureTodaySnapshot(
        context: Context,
        force: Boolean = false,
        sourceLabel: String = "00:00 Auto"
    ) {
        val db = AppDatabase.getDatabase(context)
        val todayStartMs = todayMidnightMillis()
        val todayKey = formatLocalDateKey(todayStartMs)

        val config = getConfig(context)
        val existing = db.balanceSnapshotDao().getSnapshotByDateKey(todayKey)
        val hasStaleNegativeAuto = existing != null && existing.source == "00:00 Auto" && !config.hasManualInit && existing.combinedBalance < 0.0
        if (!force && existing != null && !hasStaleNegativeAuto) return

        val transactions = db.transactionDao().getAllTransactionsList()
        val snapshots = db.balanceSnapshotDao().getAllSnapshotsList().associateBy { it.dateKey }

        val momo = getWalletBalanceAt("MOMO", todayStartMs, false, transactions, snapshots, config).value
        val bk = getWalletBalanceAt("BK", todayStartMs, false, transactions, snapshots, config).value

        db.balanceSnapshotDao().insertSnapshot(
            BalanceSnapshotEntity(
                dateKey = todayKey,
                momoBalance = momo,
                bkBalance = bk,
                combinedBalance = momo + bk,
                recordedAtMillis = System.currentTimeMillis(),
                source = sourceLabel
            )
        )
    }
}

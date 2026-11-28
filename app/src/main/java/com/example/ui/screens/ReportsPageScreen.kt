package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Download
import androidx.compose.material.icons.filled.PieChart
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.testTag
import android.app.DatePickerDialog
import android.content.Intent
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.material.icons.filled.UploadFile
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.CategoryEntity
import com.example.data.TransactionEntity
import com.example.model.Country
import com.example.ui.theme.*
import com.example.ui.util.FormatUtil

@Composable
fun ReportsPageScreen(
    transactions: List<TransactionEntity>,
    categories: List<CategoryEntity>,
    selectedCountry: Country,
    onImportContent: (String, (Int) -> Unit) -> Unit = { _, cb -> cb(0) }
) {
    val context = LocalContext.current
    var selectedTimeframe by remember { mutableStateOf("Month") }
    var anchorMillis by remember { mutableStateOf(System.currentTimeMillis()) }
    var yearFromMonth by remember { mutableStateOf(0) }
    var yearToMonth by remember { mutableStateOf(11) }
    var showFromMonthMenu by remember { mutableStateOf(false) }
    var showToMonthMenu by remember { mutableStateOf(false) }
    var showExportDialog by remember { mutableStateOf(false) }

    val importLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.OpenDocument()
    ) { uri ->
        if (uri != null) {
            try {
                val text = context.contentResolver.openInputStream(uri)?.bufferedReader()?.use { it.readText() } ?: ""
                if (text.isNotBlank()) {
                    onImportContent(text) { count ->
                        val msg = if (count > 0) "Imported & updated $count transaction(s)" else "No valid transactions found in file"
                        Toast.makeText(context, msg, Toast.LENGTH_SHORT).show()
                    }
                } else {
                    Toast.makeText(context, "Selected file is empty", Toast.LENGTH_SHORT).show()
                }
            } catch (e: Exception) {
                Toast.makeText(context, "Import failed: ${e.message}", Toast.LENGTH_SHORT).show()
            }
        }
    }

    val currencyCode = selectedCountry.currencyCode

    // Compute exact [startMillis, endMillis] for Day, Week, Month (strictly 1st -> last day), Year (month range), or All
    val (periodStartMillis, periodEndMillis, periodLabel) = remember(selectedTimeframe, anchorMillis, yearFromMonth, yearToMonth, transactions) {
        val cal = Calendar.getInstance().apply { timeInMillis = anchorMillis }
        when (selectedTimeframe) {
            "Day" -> {
                val s = (cal.clone() as Calendar).apply {
                    set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
                }
                val e = (cal.clone() as Calendar).apply {
                    set(Calendar.HOUR_OF_DAY, 23); set(Calendar.MINUTE, 59); set(Calendar.SECOND, 59); set(Calendar.MILLISECOND, 999)
                }
                val lbl = SimpleDateFormat("EEE, MMM d, yyyy", Locale.getDefault()).format(s.time)
                Triple(s.timeInMillis, e.timeInMillis, lbl)
            }
            "Week" -> {
                val s = (cal.clone() as Calendar).apply {
                    firstDayOfWeek = Calendar.MONDAY
                    set(Calendar.DAY_OF_WEEK, Calendar.MONDAY)
                    set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
                }
                if (s.timeInMillis > cal.timeInMillis) {
                    s.add(Calendar.DAY_OF_YEAR, -7)
                }
                val e = (s.clone() as Calendar).apply {
                    add(Calendar.DAY_OF_YEAR, 6)
                    set(Calendar.HOUR_OF_DAY, 23); set(Calendar.MINUTE, 59); set(Calendar.SECOND, 59); set(Calendar.MILLISECOND, 999)
                }
                val fmt = SimpleDateFormat("MMM d", Locale.getDefault())
                val fmtEnd = SimpleDateFormat("MMM d, yyyy", Locale.getDefault())
                Triple(s.timeInMillis, e.timeInMillis, "${fmt.format(s.time)} – ${fmtEnd.format(e.time)}")
            }
            "Year" -> {
                val fromM = minOf(yearFromMonth, yearToMonth)
                val toM = maxOf(yearFromMonth, yearToMonth)
                val s = (cal.clone() as Calendar).apply {
                    set(Calendar.MONTH, fromM)
                    set(Calendar.DAY_OF_MONTH, 1)
                    set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
                }
                val e = (cal.clone() as Calendar).apply {
                    set(Calendar.MONTH, toM)
                    set(Calendar.DAY_OF_MONTH, getActualMaximum(Calendar.DAY_OF_MONTH))
                    set(Calendar.HOUR_OF_DAY, 23); set(Calendar.MINUTE, 59); set(Calendar.SECOND, 59); set(Calendar.MILLISECOND, 999)
                }
                val mFmt = SimpleDateFormat("MMM", Locale.getDefault())
                Triple(s.timeInMillis, e.timeInMillis, "${cal.get(Calendar.YEAR)} (${mFmt.format(s.time)} – ${mFmt.format(e.time)})")
            }
            "All" -> {
                val minMs = transactions.minOfOrNull { it.dateEpochMillis } ?: cal.timeInMillis
                val maxMs = transactions.maxOfOrNull { it.dateEpochMillis } ?: cal.timeInMillis
                val s = Calendar.getInstance().apply {
                    timeInMillis = minMs
                    set(Calendar.DAY_OF_MONTH, 1)
                    set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
                }
                val e = Calendar.getInstance().apply {
                    timeInMillis = maxMs
                    set(Calendar.DAY_OF_MONTH, getActualMaximum(Calendar.DAY_OF_MONTH))
                    set(Calendar.HOUR_OF_DAY, 23); set(Calendar.MINUTE, 59); set(Calendar.SECOND, 59); set(Calendar.MILLISECOND, 999)
                }
                Triple(s.timeInMillis, e.timeInMillis, "All Time")
            }
            else -> {
                // Month strictly starts on the 1st of that month
                val s = (cal.clone() as Calendar).apply {
                    set(Calendar.DAY_OF_MONTH, 1)
                    set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
                }
                val e = (s.clone() as Calendar).apply {
                    set(Calendar.DAY_OF_MONTH, getActualMaximum(Calendar.DAY_OF_MONTH))
                    set(Calendar.HOUR_OF_DAY, 23); set(Calendar.MINUTE, 59); set(Calendar.SECOND, 59); set(Calendar.MILLISECOND, 999)
                }
                val mFmt = SimpleDateFormat("MMMM yyyy", Locale.getDefault())
                val dFmt = SimpleDateFormat("MMM d", Locale.getDefault())
                Triple(s.timeInMillis, e.timeInMillis, "${mFmt.format(s.time)} (${dFmt.format(s.time)} – ${dFmt.format(e.time)})")
            }
        }
    }

    val confirmedTx = if (selectedTimeframe == "All") {
        transactions.filter { it.status == "CONFIRMED" }.sortedBy { it.dateEpochMillis }
    } else {
        transactions.filter { it.status == "CONFIRMED" && it.dateEpochMillis in periodStartMillis..periodEndMillis }
            .sortedBy { it.dateEpochMillis }
    }

    // Chronological buckets: yearly for All, monthly for Year, daily for Week/Month
    // Stores (label, totalCollected, count, bucketStartMillis)
    val dailyBuckets = remember(confirmedTx, periodStartMillis, periodEndMillis, selectedTimeframe) {
        if (selectedTimeframe == "All") {
            val calStart = Calendar.getInstance().apply { timeInMillis = periodStartMillis }
            val calEnd = Calendar.getInstance().apply { timeInMillis = periodEndMillis }
            val startYr = calStart.get(Calendar.YEAR)
            val endYr = calEnd.get(Calendar.YEAR)
            val map = linkedMapOf<Int, MutableList<TransactionEntity>>()
            for (yr in startYr..endYr) map[yr] = mutableListOf()
            confirmedTx.forEach { tx ->
                val y = Calendar.getInstance().apply { timeInMillis = tx.dateEpochMillis }.get(Calendar.YEAR)
                map.getOrPut(y) { mutableListOf() }.add(tx)
            }
            map.entries.map { (yr, list) ->
                val yrMs = Calendar.getInstance().apply { set(yr, 0, 1, 12, 0, 0) }.timeInMillis
                listOf(yr.toString(), list.sumOf { kotlin.math.abs(it.amount) }, list.size, yrMs)
            }
        } else if (selectedTimeframe == "Year") {
            val mKeyFmt = SimpleDateFormat("yyyy-MM", Locale.US)
            val mLabelFmt = SimpleDateFormat("MMMM yyyy", Locale.getDefault())
            val map = linkedMapOf<String, MutableList<TransactionEntity>>()
            val cursor = Calendar.getInstance().apply {
                timeInMillis = periodStartMillis
                set(Calendar.DAY_OF_MONTH, 1)
                set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
            }
            while (cursor.timeInMillis <= periodEndMillis) {
                map[mKeyFmt.format(cursor.time)] = mutableListOf()
                cursor.add(Calendar.MONTH, 1)
            }
            confirmedTx.forEach { tx ->
                val key = mKeyFmt.format(Date(tx.dateEpochMillis))
                map.getOrPut(key) { mutableListOf() }.add(tx)
            }
            map.entries.map { (key, list) ->
                val d = mKeyFmt.parse(key) ?: Date(periodStartMillis)
                listOf(mLabelFmt.format(d), list.sumOf { kotlin.math.abs(it.amount) }, list.size, d.time)
            }
        } else {
            val dayKeyFmt = SimpleDateFormat("yyyy-MM-dd", Locale.US)
            val dayLabelFmt = SimpleDateFormat("EEE, MMM d", Locale.getDefault())
            val map = linkedMapOf<String, MutableList<TransactionEntity>>()
            val cursor = Calendar.getInstance().apply {
                timeInMillis = periodStartMillis
                set(Calendar.HOUR_OF_DAY, 0); set(Calendar.MINUTE, 0); set(Calendar.SECOND, 0); set(Calendar.MILLISECOND, 0)
            }
            while (cursor.timeInMillis <= periodEndMillis) {
                map[dayKeyFmt.format(cursor.time)] = mutableListOf()
                cursor.add(Calendar.DAY_OF_YEAR, 1)
            }
            confirmedTx.forEach { tx ->
                val key = dayKeyFmt.format(Date(tx.dateEpochMillis))
                map.getOrPut(key) { mutableListOf() }.add(tx)
            }
            map.entries.map { (key, list) ->
                val d = dayKeyFmt.parse(key) ?: Date(periodStartMillis)
                listOf(dayLabelFmt.format(d), list.sumOf { kotlin.math.abs(it.amount) }, list.size, d.time)
            }
        }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .testTag("reports_page_screen")
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            Spacer(modifier = Modifier.height(4.dp))

            Text(
                text = "Reports & Insights",
                style = MaterialTheme.typography.headlineMedium.copy(
                    fontWeight = FontWeight.Bold,
                    fontSize = 26.sp
                ),
                color = MaterialTheme.colorScheme.onSurface
            )

            // Timeframe Segmented Switch (Day / Week / Month / Year / All)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f))
                    .padding(4.dp)
            ) {
                listOf("Day", "Week", "Month", "Year", "All").forEach { period ->
                    val isSel = selectedTimeframe == period
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .fillMaxHeight()
                            .clip(RoundedCornerShape(999.dp))
                            .background(if (isSel) RoyalBlue else Color.Transparent)
                            .clickable { selectedTimeframe = period },
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = period,
                            color = if (isSel) Color.White else MaterialTheme.colorScheme.onSurfaceVariant,
                            fontWeight = if (isSel) FontWeight.Bold else FontWeight.SemiBold,
                            fontSize = 13.sp,
                            maxLines = 1
                        )
                    }
                }
            }

            // Period Navigation Bar (hidden in All mode)
            if (selectedTimeframe != "All") {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(16.dp))
                        .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.35f))
                        .padding(horizontal = 8.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    TextButton(onClick = {
                        val cal = Calendar.getInstance().apply { timeInMillis = anchorMillis }
                        when (selectedTimeframe) {
                            "Day" -> cal.add(Calendar.DAY_OF_YEAR, -1)
                            "Week" -> cal.add(Calendar.DAY_OF_YEAR, -7)
                            "Year" -> cal.add(Calendar.YEAR, -1)
                            else -> { cal.add(Calendar.MONTH, -1); cal.set(Calendar.DAY_OF_MONTH, 1) }
                        }
                        anchorMillis = cal.timeInMillis
                    }) { Text("‹ Prev", fontWeight = FontWeight.Bold) }

                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        modifier = Modifier
                            .weight(1f)
                            .clickable {
                                if (selectedTimeframe == "Day") {
                                    val cal = Calendar.getInstance().apply { timeInMillis = anchorMillis }
                                    DatePickerDialog(
                                        context,
                                        { _, y, m, d ->
                                            val picked = Calendar.getInstance().apply {
                                                set(y, m, d, 12, 0, 0)
                                            }
                                            anchorMillis = picked.timeInMillis
                                        },
                                        cal.get(Calendar.YEAR),
                                        cal.get(Calendar.MONTH),
                                        cal.get(Calendar.DAY_OF_MONTH)
                                    ).show()
                                }
                            }
                    ) {
                        Text(
                            text = periodLabel,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            textAlign = TextAlign.Center,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                        if (selectedTimeframe == "Day") {
                            Text(
                                text = "Tap to choose day",
                                fontSize = 11.sp,
                                color = RoyalBlue
                            )
                        }
                    }

                    Row(verticalAlignment = Alignment.CenterVertically) {
                        TextButton(onClick = { anchorMillis = System.currentTimeMillis() }) {
                            Text("Now", fontSize = 12.sp)
                        }
                        TextButton(onClick = {
                            val cal = Calendar.getInstance().apply { timeInMillis = anchorMillis }
                            when (selectedTimeframe) {
                                "Day" -> cal.add(Calendar.DAY_OF_YEAR, 1)
                                "Week" -> cal.add(Calendar.DAY_OF_YEAR, 7)
                                "Year" -> cal.add(Calendar.YEAR, 1)
                                else -> { cal.add(Calendar.MONTH, 1); cal.set(Calendar.DAY_OF_MONTH, 1) }
                            }
                            anchorMillis = cal.timeInMillis
                        }) { Text("Next ›", fontWeight = FontWeight.Bold) }
                    }
                }
            }

            // Month Range Picker when Year is selected
            if (selectedTimeframe == "Year") {
                val monthNames = remember {
                    (0..11).map { m ->
                        SimpleDateFormat("MMM", Locale.getDefault()).format(
                            Calendar.getInstance().apply { set(Calendar.MONTH, m); set(Calendar.DAY_OF_MONTH, 1) }.time
                        )
                    }
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(modifier = Modifier.weight(1f)) {
                        OutlinedButton(
                            onClick = { showFromMonthMenu = true },
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text("From: ${monthNames.getOrElse(yearFromMonth) { "Jan" }}", fontSize = 13.sp)
                        }
                        DropdownMenu(expanded = showFromMonthMenu, onDismissRequest = { showFromMonthMenu = false }) {
                            monthNames.forEachIndexed { idx, mName ->
                                DropdownMenuItem(
                                    text = { Text(mName) },
                                    onClick = {
                                        yearFromMonth = idx
                                        if (yearFromMonth > yearToMonth) yearToMonth = idx
                                        showFromMonthMenu = false
                                    }
                                )
                            }
                        }
                    }
                    Box(modifier = Modifier.weight(1f)) {
                        OutlinedButton(
                            onClick = { showToMonthMenu = true },
                            modifier = Modifier.fillMaxWidth(),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Text("To: ${monthNames.getOrElse(yearToMonth) { "Dec" }}", fontSize = 13.sp)
                        }
                        DropdownMenu(expanded = showToMonthMenu, onDismissRequest = { showToMonthMenu = false }) {
                            monthNames.forEachIndexed { idx, mName ->
                                DropdownMenuItem(
                                    text = { Text(mName) },
                                    onClick = {
                                        yearToMonth = idx
                                        if (yearToMonth < yearFromMonth) yearFromMonth = idx
                                        showToMonthMenu = false
                                    }
                                )
                            }
                        }
                    }
                }
            }

            // Separate Cash Inflows from Outflows (Inflows increase Balance/Income, NEVER Expenses)
            val isInflowTx: (TransactionEntity) -> Boolean = { tx ->
                val cat = tx.category.lowercase()
                cat.contains("inflow") || cat.contains("income") || cat.contains("salary") || cat.contains("credit") || cat.contains("deposit")
            }
            val totalInflow = confirmedTx.filter { it.amount != 0.0 && isInflowTx(it) }.sumOf { kotlin.math.abs(it.amount) }
            val totalSpend = confirmedTx.filter { it.amount != 0.0 && !isInflowTx(it) }.sumOf { kotlin.math.abs(it.amount) }
            val totalFees = confirmedTx.sumOf { kotlin.math.abs(it.fee) }

            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(26.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Column(modifier = Modifier.padding(22.dp)) {
                    Text(
                        "Total Price Collected ($selectedTimeframe)",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    Text(
                        text = FormatUtil.formatCurrency(totalSpend, currencyCode),
                        style = MaterialTheme.typography.headlineLarge.copy(
                            fontWeight = FontWeight.Bold,
                            fontSize = 34.sp
                        ),
                        color = RoyalBlue
                    )
                    Spacer(modifier = Modifier.height(4.dp))
                    Text(
                        text = "${confirmedTx.size} transaction(s) • $periodLabel",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
            }

            // Total Transaction Fees Card (Tracked separately with its own category)
            if (totalFees > 0) {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(26.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, RapportButter.copy(alpha = 0.4f)),
                    colors = CardDefaults.cardColors(containerColor = RapportButter.copy(alpha = 0.15f)),
                    elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(20.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                "Total $selectedTimeframe Transaction Fees",
                                style = MaterialTheme.typography.bodyMedium,
                                color = Color(0xFF92400E)
                            )
                            Spacer(modifier = Modifier.height(6.dp))
                            Text(
                                text = FormatUtil.formatCurrency(totalFees, currencyCode),
                                style = MaterialTheme.typography.titleLarge.copy(
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 22.sp
                                ),
                                color = Color(0xFFB45309)
                            )
                        }
                        Surface(
                            color = Color(0xFFFEF3C7),
                            shape = RoundedCornerShape(999.dp)
                        ) {
                            Text(
                                text = "Category: Transaction Fees",
                                style = MaterialTheme.typography.bodySmall.copy(fontWeight = FontWeight.Bold),
                                color = Color(0xFF92400E),
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                            )
                        }
                    }
                }
            }

            // Smart Tip Card
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(22.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, RapportPine.copy(alpha = 0.25f)),
                colors = CardDefaults.cardColors(containerColor = RapportPine.copy(alpha = 0.12f))
            ) {
                Row(
                    modifier = Modifier.padding(18.dp),
                    verticalAlignment = Alignment.Top
                ) {
                    Icon(
                        Icons.Default.AutoAwesome,
                        contentDescription = null,
                        tint = RoyalBlue,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(modifier = Modifier.width(12.dp))
                    Column {
                        Text(
                            "Smart Tip",
                            fontWeight = FontWeight.Bold,
                            style = MaterialTheme.typography.titleMedium,
                            color = RoyalBlue
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        Text(
                            "Transactions are automatically sorted by category. Review your categories to keep reports accurate.",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            // Top Spending Categories
            Text(
                text = "Top Spending Categories",
                style = MaterialTheme.typography.titleLarge.copy(
                    fontWeight = FontWeight.Bold,
                    fontSize = 18.sp
                ),
                color = MaterialTheme.colorScheme.onSurface
            )

            val categoryTotals = confirmedTx.groupBy { it.category }
                .mapValues { entry -> entry.value.sumOf { kotlin.math.abs(it.amount) } }
                .toList()
                .sortedByDescending { it.second }

            val maxCategorySpend = (categoryTotals.maxOfOrNull { it.second } ?: 1.0).coerceAtLeast(1.0)

            if (categoryTotals.isEmpty()) {
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(22.dp),
                    border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                    colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
                ) {
                    Box(modifier = Modifier.fillMaxWidth().padding(24.dp), contentAlignment = Alignment.Center) {
                        Text("No categorized expenses yet", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            } else {
                categoryTotals.forEach { (catName, amount) ->
                    val ratio = (amount / maxCategorySpend).toFloat()
                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(22.dp),
                        border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
                    ) {
                        Column(modifier = Modifier.padding(18.dp)) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    catName,
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 15.sp,
                                    color = MaterialTheme.colorScheme.onSurface
                                )
                                Text(
                                    FormatUtil.formatCurrency(amount, currencyCode),
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 15.sp,
                                    color = RoyalBlue
                                )
                            }
                            Spacer(modifier = Modifier.height(10.dp))
                            LinearProgressIndicator(
                                progress = { ratio.coerceIn(0.05f, 1f) },
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .height(6.dp)
                                    .clip(RoundedCornerShape(999.dp)),
                                color = RoyalBlue,
                                trackColor = MaterialTheme.colorScheme.surfaceVariant
                            )
                        }
                    }
                }
            }

            // Daily Price Collected Breakdown (sorted chronologically by day)
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(22.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface)
            ) {
                Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text(
                        text = if (selectedTimeframe == "Day") "Transactions on $periodLabel" else "Daily Price Collected ($periodLabel)",
                        fontWeight = FontWeight.Bold,
                        style = MaterialTheme.typography.titleMedium,
                        color = MaterialTheme.colorScheme.onSurface
                    )
                    if (selectedTimeframe == "Day") {
                        if (confirmedTx.isEmpty()) {
                            Text(
                                text = "No transactions recorded for this day.",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        } else {
                            confirmedTx.forEach { tx ->
                                val timeStr = SimpleDateFormat("HH:mm", Locale.getDefault()).format(Date(tx.dateEpochMillis))
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(tx.merchant.ifBlank { tx.category }, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                                        Text("$timeStr • ${tx.category}", fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                                    }
                                    Text(
                                        text = FormatUtil.formatCurrency(kotlin.math.abs(tx.amount), currencyCode),
                                        fontWeight = FontWeight.Bold,
                                        color = RoyalBlue
                                    )
                                }
                            }
                        }
                    } else {
                        dailyBuckets.forEach { row ->
                            val dayLbl = row[0] as String
                            val dayTotal = row[1] as Double
                            val dayCount = row[2] as Int
                            val bucketMs = row[3] as Long
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable {
                                        anchorMillis = bucketMs
                                        selectedTimeframe = when (selectedTimeframe) {
                                            "All" -> "Year"
                                            "Year" -> "Month"
                                            else -> "Day"
                                        }
                                    }
                                    .padding(vertical = 4.dp),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "$dayLbl ($dayCount)",
                                    fontSize = 13.sp,
                                    fontWeight = if (dayCount > 0) FontWeight.SemiBold else FontWeight.Normal,
                                    color = if (dayCount > 0) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurfaceVariant
                                )
                                Text(
                                    text = FormatUtil.formatCurrency(dayTotal, currencyCode),
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (dayTotal > 0) RoyalBlue else MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                    }
                }
            }

            // Import CSV / JSON Financial Data Card
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { importLauncher.launch(arrayOf("text/csv", "text/comma-separated-values", "application/json", "*/*")) },
                shape = RoundedCornerShape(22.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Row(
                    modifier = Modifier.padding(18.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        Icons.Default.UploadFile,
                        contentDescription = null,
                        tint = RapportPine,
                        modifier = Modifier.size(24.dp)
                    )
                    Spacer(modifier = Modifier.width(16.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            "Import CSV / JSON Data",
                            fontWeight = FontWeight.Bold,
                            fontSize = 15.sp,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            "Upload exported CSV or JSON to update transactions immediately",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    Icon(
                        Icons.Default.ChevronRight,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(20.dp)
                    )
                }
            }

            // Export Financial Data Card
            Card(
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { showExportDialog = true },
                shape = RoundedCornerShape(22.dp),
                border = androidx.compose.foundation.BorderStroke(1.dp, MaterialTheme.colorScheme.outlineVariant),
                colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surface),
                elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
            ) {
                Row(
                    modifier = Modifier.padding(18.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(
                        Icons.Default.Download,
                        contentDescription = null,
                        tint = RoyalBlue,
                        modifier = Modifier.size(24.dp)
                    )
                    Spacer(modifier = Modifier.width(16.dp))
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            "Export Financial Data",
                            fontWeight = FontWeight.Bold,
                            fontSize = 15.sp,
                            color = MaterialTheme.colorScheme.onSurface
                        )
                        Spacer(modifier = Modifier.height(2.dp))
                        Text(
                            "Download CSV / JSON summary for your records",
                            style = MaterialTheme.typography.bodySmall,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    Icon(
                        Icons.Default.ChevronRight,
                        contentDescription = null,
                        tint = MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(20.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(24.dp))
        }
    }

    if (showExportDialog) {
        AlertDialog(
            onDismissRequest = { showExportDialog = false },
            title = { Text("Export Financial Data") },
            text = {
                Text(
                    "Export " + transactions.size + " transactions compiled as a CSV or JSON report for your records, accounting, or backup."
                )
            },
            confirmButton = {
                TextButton(onClick = {
                    showExportDialog = false
                    try {
                        val csvHeader = "ID,Date,Merchant,Category,Source,Status,Amount,Currency,Fee,FeeCategory\n"
                        val csvBody = transactions.joinToString("\n") { t ->
                            val dateStr = SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.getDefault()).format(Date(t.dateEpochMillis))
                            val cleanMerchant = t.merchant.replace("\"", "\"\"")
                            val cleanCat = t.category.replace("\"", "\"\"")
                            val cleanSource = t.source.replace("\"", "\"\"")
                            val cleanStatus = t.status.replace("\"", "\"\"")
                            val cleanFeeCat = t.feeCategory.replace("\"", "\"\"")
                            "\"" + t.id + "\",\"" + dateStr + "\",\"" + cleanMerchant + "\",\"" + cleanCat + "\",\"" + cleanSource + "\",\"" + cleanStatus + "\"," + t.amount + ",\"" + t.currency + "\"," + t.fee + ",\"" + cleanFeeCat + "\""
                        }
                        val fullCsv = "\uFEFF" + csvHeader + csvBody

                        val sendIntent = Intent(Intent.ACTION_SEND).apply {
                            type = "text/csv"
                            putExtra(Intent.EXTRA_SUBJECT, "PromptPay Financial Report (" + currencyCode + ")")
                            putExtra(Intent.EXTRA_TEXT, fullCsv)
                        }
                        context.startActivity(Intent.createChooser(sendIntent, "Export Financial Data (CSV)"))
                        Toast.makeText(context, "Exporting " + transactions.size + " transactions...", Toast.LENGTH_SHORT).show()
                    } catch (e: Exception) {
                        Toast.makeText(context, "Export failed: " + e.message, Toast.LENGTH_SHORT).show()
                    }
                }) {
                    Text("Export CSV")
                }
            },
            dismissButton = {
                TextButton(onClick = {
                    showExportDialog = false
                    try {
                        val json = buildString {
                            append("[\n")
                            transactions.forEachIndexed { index, t ->
                                val dateStr = SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss'Z'", Locale.US).format(Date(t.dateEpochMillis))
                                val cleanMerchant = t.merchant.replace("\"", "\\\"")
                                val cleanCat = t.category.replace("\"", "\\\"")
                                val cleanSource = t.source.replace("\"", "\\\"")
                                val cleanStatus = t.status.replace("\"", "\\\"")
                                val cleanFeeCat = t.feeCategory.replace("\"", "\\\"")
                                append("  {\n")
                                append("    \"id\": \"" + t.id + "\",\n")
                                append("    \"date\": \"" + dateStr + "\",\n")
                                append("    \"merchant\": \"" + cleanMerchant + "\",\n")
                                append("    \"category\": \"" + cleanCat + "\",\n")
                                append("    \"source\": \"" + cleanSource + "\",\n")
                                append("    \"status\": \"" + cleanStatus + "\",\n")
                                append("    \"amount\": " + t.amount + ",\n")
                                append("    \"currency\": \"" + t.currency + "\",\n")
                                append("    \"fee\": " + t.fee + ",\n")
                                append("    \"feeCategory\": \"" + cleanFeeCat + "\"\n")
                                append("  }" + (if (index < transactions.size - 1) "," else "") + "\n")
                            }
                            append("]\n")
                        }

                        val sendIntent = Intent(Intent.ACTION_SEND).apply {
                            type = "application/json"
                            putExtra(Intent.EXTRA_SUBJECT, "PromptPay JSON Backup (" + currencyCode + ")")
                            putExtra(Intent.EXTRA_TEXT, json)
                        }
                        context.startActivity(Intent.createChooser(sendIntent, "Export JSON Backup"))
                        Toast.makeText(context, "Exporting JSON backup...", Toast.LENGTH_SHORT).show()
                    } catch (e: Exception) {
                        Toast.makeText(context, "Export failed: " + e.message, Toast.LENGTH_SHORT).show()
                    }
                }) {
                    Text("Export JSON")
                }
            }
        )
    }
}

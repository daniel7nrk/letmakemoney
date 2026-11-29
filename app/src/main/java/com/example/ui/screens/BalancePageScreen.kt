package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AccountBalanceWallet
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Schedule
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.BalanceLedgerHelper
import com.example.data.BalanceSnapshotEntity
import com.example.data.TransactionEntity
import com.example.model.Country
import com.example.ui.theme.*
import com.example.ui.util.FormatUtil
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import kotlin.math.abs

private data class BalanceBucketRow(
    val label: String,
    val startMillis: Long,
    val endMillis: Long,
    val opening: Double,
    val gained: Double,
    val spent: Double,
    val closing: Double,
    val source: String,
    val nextTimeframe: String
)

@Composable
fun BalancePageScreen(
    transactions: List<TransactionEntity>,
    snapshots: List<BalanceSnapshotEntity>,
    selectedCountry: Country,
    onSaveOpeningBalances: (Double, Double) -> Unit,
    onRecordSnapshotNow: () -> Unit,
    onTransactionClick: (Long) -> Unit
) {
    val context = LocalContext.current
    val curr = selectedCountry.currencyCode
    var selectedWallet by remember { mutableStateOf("COMBINED") } // COMBINED, MOMO, BK
    var selectedTimeframe by remember { mutableStateOf("Month") }   // Day, Week, Month, Year
    var anchorMillis by remember { mutableStateOf(System.currentTimeMillis()) }
    var showOpeningDialog by remember { mutableStateOf(false) }

    val config = remember(snapshots, showOpeningDialog) { BalanceLedgerHelper.getConfig(context) }
    val snapshotMap = remember(snapshots) { snapshots.associateBy { it.dateKey } }

    // Period bounds
    val (periodStartMs, periodEndMs, periodLabel) = remember(selectedTimeframe, anchorMillis) {
        val cal = Calendar.getInstance().apply { timeInMillis = anchorMillis }
        when (selectedTimeframe) {
            "Day" -> {
                cal.set(Calendar.HOUR_OF_DAY, 0); cal.set(Calendar.MINUTE, 0); cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0)
                val start = cal.timeInMillis
                cal.set(Calendar.HOUR_OF_DAY, 23); cal.set(Calendar.MINUTE, 59); cal.set(Calendar.SECOND, 59); cal.set(Calendar.MILLISECOND, 999)
                val end = cal.timeInMillis
                Triple(start, end, SimpleDateFormat("EEE, MMM d, yyyy", Locale.getDefault()).format(Date(start)))
            }
            "Week" -> {
                val dow = cal.get(Calendar.DAY_OF_WEEK)
                val offset = if (dow == Calendar.SUNDAY) 6 else dow - Calendar.MONDAY
                cal.add(Calendar.DAY_OF_YEAR, -offset)
                cal.set(Calendar.HOUR_OF_DAY, 0); cal.set(Calendar.MINUTE, 0); cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0)
                val start = cal.timeInMillis
                cal.add(Calendar.DAY_OF_YEAR, 6)
                cal.set(Calendar.HOUR_OF_DAY, 23); cal.set(Calendar.MINUTE, 59); cal.set(Calendar.SECOND, 59); cal.set(Calendar.MILLISECOND, 999)
                val end = cal.timeInMillis
                val fmt = SimpleDateFormat("MMM d", Locale.getDefault())
                Triple(start, end, "${fmt.format(Date(start))} – ${fmt.format(Date(end))}")
            }
            "Year" -> {
                cal.set(Calendar.MONTH, Calendar.JANUARY); cal.set(Calendar.DAY_OF_MONTH, 1)
                cal.set(Calendar.HOUR_OF_DAY, 0); cal.set(Calendar.MINUTE, 0); cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0)
                val start = cal.timeInMillis
                cal.set(Calendar.MONTH, Calendar.DECEMBER); cal.set(Calendar.DAY_OF_MONTH, 31)
                cal.set(Calendar.HOUR_OF_DAY, 23); cal.set(Calendar.MINUTE, 59); cal.set(Calendar.SECOND, 59); cal.set(Calendar.MILLISECOND, 999)
                val end = cal.timeInMillis
                Triple(start, end, SimpleDateFormat("yyyy", Locale.getDefault()).format(Date(start)))
            }
            else -> {
                cal.set(Calendar.DAY_OF_MONTH, 1)
                cal.set(Calendar.HOUR_OF_DAY, 0); cal.set(Calendar.MINUTE, 0); cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0)
                val start = cal.timeInMillis
                cal.set(Calendar.DAY_OF_MONTH, cal.getActualMaximum(Calendar.DAY_OF_MONTH))
                cal.set(Calendar.HOUR_OF_DAY, 23); cal.set(Calendar.MINUTE, 59); cal.set(Calendar.SECOND, 59); cal.set(Calendar.MILLISECOND, 999)
                val end = cal.timeInMillis
                Triple(start, end, SimpleDateFormat("MMMM yyyy", Locale.getDefault()).format(Date(start)))
            }
        }
    }

    val walletMatches: (TransactionEntity) -> Boolean = { tx ->
        selectedWallet == "COMBINED" || BalanceLedgerHelper.getTxWallet(tx) == selectedWallet
    }

    val effectivePeriodStartMs = maxOf(periodStartMs, config.trackingStartMs)
    val periodTxs = remember(transactions, selectedWallet, effectivePeriodStartMs, periodEndMs) {
        transactions
            .filter { it.dateEpochMillis in effectivePeriodStartMs..periodEndMs && walletMatches(it) }
            .sortedBy { it.dateEpochMillis }
    }

    val getCompositeBalance: (Long, Boolean) -> BalanceLedgerHelper.BalanceResult = { cutoffMs, isStart ->
        when (selectedWallet) {
            "MOMO" -> BalanceLedgerHelper.getWalletBalanceAt("MOMO", cutoffMs, isStart, transactions, snapshotMap, config)
            "BK" -> BalanceLedgerHelper.getWalletBalanceAt("BK", cutoffMs, isStart, transactions, snapshotMap, config)
            else -> {
                val m = BalanceLedgerHelper.getWalletBalanceAt("MOMO", cutoffMs, isStart, transactions, snapshotMap, config)
                val b = BalanceLedgerHelper.getWalletBalanceAt("BK", cutoffMs, isStart, transactions, snapshotMap, config)
                BalanceLedgerHelper.BalanceResult(
                    value = m.value + b.value,
                    source = if (m.source == b.source) m.source else "${m.source} / ${b.source}"
                )
            }
        }
    }

    val totalGained = remember(periodTxs) {
        periodTxs.filter { BalanceLedgerHelper.isInflowTx(it) }.sumOf { abs(it.amount) }
    }
    val totalSpent = remember(periodTxs) {
        periodTxs.filter { !BalanceLedgerHelper.isInflowTx(it) }.sumOf { abs(it.amount) + abs(it.fee) }
    }
    val effectiveEndMs = minOf(periodEndMs, System.currentTimeMillis()).coerceAtLeast(periodStartMs)
    val startBalance = remember(transactions, snapshotMap, config, selectedWallet, periodStartMs) {
        getCompositeBalance(periodStartMs, true)
    }
    val endBalance = remember(transactions, snapshotMap, config, selectedWallet, effectiveEndMs) {
        getCompositeBalance(effectiveEndMs, false)
    }

    val todayKey = remember { BalanceLedgerHelper.formatLocalDateKey(System.currentTimeMillis()) }
    val todaySnap = snapshotMap[todayKey]

    val buckets = remember(selectedTimeframe, periodStartMs, periodEndMs, periodTxs, snapshotMap, config, selectedWallet) {
        if (selectedTimeframe == "Day") {
            emptyList()
        } else {
            val list = mutableListOf<BalanceBucketRow>()
            val cal = Calendar.getInstance().apply { timeInMillis = periodStartMs }
            if (selectedTimeframe == "Year") {
                val mFmt = SimpleDateFormat("MMMM yyyy", Locale.getDefault())
                for (m in 0..11) {
                    cal.set(Calendar.MONTH, m); cal.set(Calendar.DAY_OF_MONTH, 1)
                    cal.set(Calendar.HOUR_OF_DAY, 0); cal.set(Calendar.MINUTE, 0); cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0)
                    val bStart = cal.timeInMillis
                    cal.set(Calendar.DAY_OF_MONTH, cal.getActualMaximum(Calendar.DAY_OF_MONTH))
                    cal.set(Calendar.HOUR_OF_DAY, 23); cal.set(Calendar.MINUTE, 59); cal.set(Calendar.SECOND, 59); cal.set(Calendar.MILLISECOND, 999)
                    val bEnd = cal.timeInMillis
                    val bTxs = periodTxs.filter { it.dateEpochMillis in bStart..bEnd }
                    val bGain = bTxs.filter { BalanceLedgerHelper.isInflowTx(it) }.sumOf { abs(it.amount) }
                    val bSpend = bTxs.filter { !BalanceLedgerHelper.isInflowTx(it) }.sumOf { abs(it.amount) + abs(it.fee) }
                    val openRes = getCompositeBalance(bStart, true)
                    val closeEnd = minOf(bEnd, System.currentTimeMillis())
                    val closeRes = if (closeEnd >= bStart) getCompositeBalance(closeEnd, false) else openRes
                    list.add(
                        BalanceBucketRow(
                            label = mFmt.format(Date(bStart)),
                            startMillis = bStart,
                            endMillis = bEnd,
                            opening = openRes.value,
                            gained = bGain,
                            spent = bSpend,
                            closing = closeRes.value,
                            source = openRes.source,
                            nextTimeframe = "Month"
                        )
                    )
                }
            } else {
                val dFmt = SimpleDateFormat("EEE, MMM d, yyyy", Locale.getDefault())
                while (cal.timeInMillis <= periodEndMs) {
                    cal.set(Calendar.HOUR_OF_DAY, 0); cal.set(Calendar.MINUTE, 0); cal.set(Calendar.SECOND, 0); cal.set(Calendar.MILLISECOND, 0)
                    val bStart = cal.timeInMillis
                    cal.set(Calendar.HOUR_OF_DAY, 23); cal.set(Calendar.MINUTE, 59); cal.set(Calendar.SECOND, 59); cal.set(Calendar.MILLISECOND, 999)
                    val bEnd = cal.timeInMillis
                    val bTxs = periodTxs.filter { it.dateEpochMillis in bStart..bEnd }
                    val bGain = bTxs.filter { BalanceLedgerHelper.isInflowTx(it) }.sumOf { abs(it.amount) }
                    val bSpend = bTxs.filter { !BalanceLedgerHelper.isInflowTx(it) }.sumOf { abs(it.amount) + abs(it.fee) }
                    val openRes = getCompositeBalance(bStart, true)
                    val closeEnd = minOf(bEnd, System.currentTimeMillis())
                    val closeRes = if (closeEnd >= bStart) getCompositeBalance(closeEnd, false) else openRes
                    list.add(
                        BalanceBucketRow(
                            label = dFmt.format(Date(bStart)),
                            startMillis = bStart,
                            endMillis = bEnd,
                            opening = openRes.value,
                            gained = bGain,
                            spent = bSpend,
                            closing = closeRes.value,
                            source = openRes.source,
                            nextTimeframe = "Day"
                        )
                    )
                    cal.add(Calendar.DAY_OF_YEAR, 1)
                }
            }
            list
        }
    }

    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .background(MaterialTheme.colorScheme.background)
            .padding(horizontal = 16.dp),
        contentPadding = PaddingValues(top = 16.dp, bottom = 100.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Header
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = "Balance",
                        fontSize = 24.sp,
                        fontWeight = FontWeight.Bold,
                        color = MaterialTheme.colorScheme.onBackground
                    )
                    Text(
                        text = "00:00 local-time balance ledger",
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                OutlinedButton(
                    onClick = { showOpeningDialog = true },
                    shape = RoundedCornerShape(999.dp),
                    contentPadding = PaddingValues(horizontal = 12.dp, vertical = 6.dp)
                ) {
                    Icon(Icons.Default.AccountBalanceWallet, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Set Opening", fontSize = 12.sp)
                }
            }
        }

        // Wallet Selector Pills (Combined / MoMo / BK Bank)
        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                listOf("COMBINED" to "Combined", "MOMO" to "MoMo", "BK" to "BK Bank").forEach { (key, label) ->
                    val selected = selectedWallet == key
                    FilterChip(
                        selected = selected,
                        onClick = { selectedWallet = key },
                        label = { Text(label, fontSize = 12.sp, fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal) },
                        shape = RoundedCornerShape(999.dp)
                    )
                }
            }
        }

        // Timeframe Pills + Period Navigator
        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    listOf("Day", "Week", "Month", "Year").forEach { tf ->
                        val selected = selectedTimeframe == tf
                        FilterChip(
                            selected = selected,
                            onClick = { selectedTimeframe = tf },
                            label = { Text(tf, fontSize = 12.sp, fontWeight = if (selected) FontWeight.Bold else FontWeight.Normal) },
                            shape = RoundedCornerShape(999.dp)
                        )
                    }
                }
                Surface(
                    shape = RoundedCornerShape(999.dp),
                    color = MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.5f)
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 8.dp, vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        IconButton(onClick = {
                            val cal = Calendar.getInstance().apply { timeInMillis = anchorMillis }
                            when (selectedTimeframe) {
                                "Day" -> cal.add(Calendar.DAY_OF_YEAR, -1)
                                "Week" -> cal.add(Calendar.WEEK_OF_YEAR, -1)
                                "Year" -> cal.add(Calendar.YEAR, -1)
                                else -> cal.add(Calendar.MONTH, -1)
                            }
                            anchorMillis = cal.timeInMillis
                        }) {
                            Icon(Icons.Default.ChevronLeft, contentDescription = "Previous")
                        }
                        Text(
                            text = periodLabel,
                            fontWeight = FontWeight.Bold,
                            fontSize = 13.sp,
                            modifier = Modifier.clickable { anchorMillis = System.currentTimeMillis() }
                        )
                        IconButton(onClick = {
                            val cal = Calendar.getInstance().apply { timeInMillis = anchorMillis }
                            when (selectedTimeframe) {
                                "Day" -> cal.add(Calendar.DAY_OF_YEAR, 1)
                                "Week" -> cal.add(Calendar.WEEK_OF_YEAR, 1)
                                "Year" -> cal.add(Calendar.YEAR, 1)
                                else -> cal.add(Calendar.MONTH, 1)
                            }
                            anchorMillis = cal.timeInMillis
                        }) {
                            Icon(Icons.Default.ChevronRight, contentDescription = "Next")
                        }
                    }
                }
            }
        }

        // 4 Summary Cards (2x2 Grid)
        item {
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    BalanceStatCard(
                        title = "Start (00:00)",
                        value = FormatUtil.formatCurrency(startBalance.value, curr),
                        subtitle = startBalance.source,
                        valueColor = MaterialTheme.colorScheme.onSurface,
                        modifier = Modifier.weight(1f)
                    )
                    BalanceStatCard(
                        title = "Gained",
                        value = "+${FormatUtil.formatCurrency(totalGained, curr)}",
                        subtitle = "Inflows",
                        valueColor = RapportPine,
                        modifier = Modifier.weight(1f)
                    )
                }
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    BalanceStatCard(
                        title = "Spent",
                        value = "-${FormatUtil.formatCurrency(totalSpent, curr)}",
                        subtitle = "Outflows + fees",
                        valueColor = Color(0xFFC8431F),
                        modifier = Modifier.weight(1f)
                    )
                    BalanceStatCard(
                        title = "Balance Left",
                        value = FormatUtil.formatCurrency(endBalance.value, curr),
                        subtitle = "Net: ${if (totalGained - totalSpent >= 0) "+" else "-"}${FormatUtil.formatCurrency(abs(totalGained - totalSpent), curr)}",
                        valueColor = RapportPine,
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }

        // 00:00 Midnight Snapshot Status Banner
        item {
            Surface(
                shape = RoundedCornerShape(16.dp),
                color = MaterialTheme.colorScheme.surface,
                tonalElevation = 1.dp
            ) {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(Icons.Default.Schedule, contentDescription = null, tint = RapportPine, modifier = Modifier.size(20.dp))
                        Spacer(Modifier.width(10.dp))
                        Column {
                            Text(
                                text = "00:00 Local Snapshot",
                                fontWeight = FontWeight.SemiBold,
                                fontSize = 13.sp
                            )
                            Text(
                                text = if (todaySnap != null) {
                                    "Recorded $todayKey: ${FormatUtil.formatCurrency(todaySnap.combinedBalance, curr)} (${todaySnap.source})"
                                } else {
                                    "Will record automatically at 00:00 local time"
                                },
                                fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                    }
                    TextButton(onClick = onRecordSnapshotNow) {
                        Text("Record Now", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                    }
                }
            }
        }

        // Breakdown list
        if (selectedTimeframe == "Day") {
            if (periodTxs.isEmpty()) {
                item {
                    Surface(
                        shape = RoundedCornerShape(16.dp),
                        color = MaterialTheme.colorScheme.surface
                    ) {
                        Text(
                            text = "No transactions on this day. Starting balance at 00:00: ${FormatUtil.formatCurrency(startBalance.value, curr)}",
                            modifier = Modifier.padding(20.dp),
                            color = MaterialTheme.colorScheme.onSurfaceVariant,
                            fontSize = 13.sp
                        )
                    }
                }
            } else {
                var running = startBalance.value
                val dayItems = periodTxs.map { tx ->
                    val delta = BalanceLedgerHelper.getWalletNetDelta(tx)
                    val smsBal = if (selectedWallet == "COMBINED") null else BalanceLedgerHelper.extractBalanceFromText("${tx.description} ${tx.notes}")
                    running = smsBal ?: (running + delta)
                    Triple(tx, delta, running)
                }
                items(dayItems) { (tx, delta, balAfter) ->
                    Surface(
                        shape = RoundedCornerShape(14.dp),
                        color = MaterialTheme.colorScheme.surface,
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable { onTransactionClick(tx.id) }
                    ) {
                        Row(
                            modifier = Modifier.padding(14.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(tx.merchant.ifBlank { tx.description }, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                                Text(
                                    "${BalanceLedgerHelper.getTxWallet(tx)} • ${SimpleDateFormat("HH:mm", Locale.getDefault()).format(Date(tx.dateEpochMillis))}",
                                    fontSize = 11.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                            Column(horizontalAlignment = Alignment.End) {
                                Text(
                                    text = "${if (delta >= 0) "+" else "-"}${FormatUtil.formatCurrency(abs(delta), curr)}",
                                    fontWeight = FontWeight.Bold,
                                    fontSize = 13.sp,
                                    color = if (delta >= 0) RapportPine else Color(0xFFC8431F)
                                )
                                Text(
                                    text = "Left: ${FormatUtil.formatCurrency(balAfter, curr)}",
                                    fontSize = 11.sp,
                                    color = MaterialTheme.colorScheme.onSurfaceVariant
                                )
                            }
                        }
                    }
                }
            }
        } else {
            items(buckets) { bucket ->
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = MaterialTheme.colorScheme.surface,
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable {
                            anchorMillis = bucket.startMillis
                            selectedTimeframe = bucket.nextTimeframe
                        }
                ) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(bucket.label, fontWeight = FontWeight.Bold, fontSize = 13.5.sp)
                            Text(bucket.source, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Spacer(Modifier.height(6.dp))
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text("Start: ${FormatUtil.formatCurrency(bucket.opening, curr)}", fontSize = 12.sp)
                            Text("+${FormatUtil.formatCurrency(bucket.gained, curr)}", fontSize = 12.sp, color = RapportPine)
                            Text("-${FormatUtil.formatCurrency(bucket.spent, curr)}", fontSize = 12.sp, color = Color(0xFFC8431F))
                            Text("Left: ${FormatUtil.formatCurrency(bucket.closing, curr)}", fontSize = 12.sp, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
        }
    }

    if (showOpeningDialog) {
        var momoText by remember { mutableStateOf(if (config.momoInit != 0.0) config.momoInit.toLong().toString() else "") }
        var bkText by remember { mutableStateOf(if (config.bkInit != 0.0) config.bkInit.toLong().toString() else "") }
        AlertDialog(
            onDismissRequest = { showOpeningDialog = false },
            title = { Text("Set Opening Balances ($curr)") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text(
                        "Optional baseline if past SMS history has no balance message. Future 00:00 snapshots build from this.",
                        fontSize = 12.sp,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                    OutlinedTextField(
                        value = momoText,
                        onValueChange = { momoText = it },
                        label = { Text("MoMo Opening Balance") },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        singleLine = true
                    )
                    OutlinedTextField(
                        value = bkText,
                        onValueChange = { bkText = it },
                        label = { Text("BK Bank Opening Balance") },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                        singleLine = true
                    )
                }
            },
            confirmButton = {
                Button(onClick = {
                    val m = momoText.toDoubleOrNull() ?: 0.0
                    val b = bkText.toDoubleOrNull() ?: 0.0
                    onSaveOpeningBalances(m, b)
                    showOpeningDialog = false
                }) {
                    Text("Save")
                }
            },
            dismissButton = {
                TextButton(onClick = { showOpeningDialog = false }) {
                    Text("Cancel")
                }
            }
        )
    }
}

@Composable
private fun BalanceStatCard(
    title: String,
    value: String,
    subtitle: String,
    valueColor: Color,
    modifier: Modifier = Modifier
) {
    Surface(
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        color = MaterialTheme.colorScheme.surface,
        tonalElevation = 1.dp
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Text(title, fontSize = 11.5.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Spacer(Modifier.height(4.dp))
            Text(value, fontSize = 17.sp, fontWeight = FontWeight.Bold, color = valueColor)
            Spacer(Modifier.height(2.dp))
            Text(subtitle, fontSize = 10.5.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
    }
}

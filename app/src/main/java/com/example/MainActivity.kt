package com.example

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.core.app.ActivityCompat
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import com.example.ui.AppNavigation
import com.example.ui.MainViewModel
import com.example.ui.theme.MyApplicationTheme
import com.example.worker.MidnightBalanceWorker
import com.example.worker.PendingReviewWorker
import com.example.worker.SpendingReportWorker
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import java.util.Calendar
import java.util.concurrent.TimeUnit

class MainActivity : FragmentActivity() {

    private val viewModel: MainViewModel by viewModels()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()

        requestSmsAndNotificationPermissions()

        // Schedule WorkManager for pending transaction reviews, spending reports & 00:00 balance snapshots
        schedulePendingReviewWorker()
        scheduleSpendingReportWorker()
        scheduleMidnightBalanceWorker()
        CoroutineScope(Dispatchers.IO).launch {
            com.example.data.BalanceLedgerHelper.ensureTodaySnapshot(applicationContext, false, "00:00 Auto")
        }

        // Background Supabase sync (100% offline-first: runs only if online, never blocks)
        com.example.sync.SupabaseSyncManager.syncIfOnline(applicationContext)

        handleIntent(intent)

        setContent {
            MyApplicationTheme {
                AppNavigation(viewModel = viewModel)
            }
        }
    }

    private fun requestSmsAndNotificationPermissions() {
        val permissionsToRequest = mutableListOf(
            Manifest.permission.RECEIVE_SMS,
            Manifest.permission.READ_SMS
        )
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            permissionsToRequest.add(Manifest.permission.POST_NOTIFICATIONS)
        }

        val missingPermissions = permissionsToRequest.filter {
            ContextCompat.checkSelfPermission(this, it) != PackageManager.PERMISSION_GRANTED
        }

        if (missingPermissions.isNotEmpty()) {
            ActivityCompat.requestPermissions(
                this,
                missingPermissions.toTypedArray(),
                101
            )
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIntent(intent)
    }

    private fun handleIntent(intent: Intent?) {
        if (intent == null) return
        val navigateTo = intent.getStringExtra("navigate_to")
        val txId = intent.getLongExtra("transaction_id", -1L)
        if (!navigateTo.isNullOrBlank()) {
            intent.removeExtra("navigate_to")
            intent.removeExtra("transaction_id")
            viewModel.handleDeepLink(navigateTo, txId)
        }
    }

    private fun schedulePendingReviewWorker() {
        try {
            val workRequest = PeriodicWorkRequestBuilder<PendingReviewWorker>(1, TimeUnit.DAYS).build()
            WorkManager.getInstance(applicationContext).enqueueUniquePeriodicWork(
                "pending_review_worker",
                ExistingPeriodicWorkPolicy.KEEP,
                workRequest
            )
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    private fun scheduleSpendingReportWorker() {
        try {
            val workRequest = PeriodicWorkRequestBuilder<SpendingReportWorker>(1, TimeUnit.DAYS).build()
            WorkManager.getInstance(applicationContext).enqueueUniquePeriodicWork(
                "spending_report_worker",
                ExistingPeriodicWorkPolicy.KEEP,
                workRequest
            )
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }

    private fun scheduleMidnightBalanceWorker() {
        try {
            val now = Calendar.getInstance()
            val nextMidnight = Calendar.getInstance().apply {
                set(Calendar.HOUR_OF_DAY, 0)
                set(Calendar.MINUTE, 0)
                set(Calendar.SECOND, 5)
                set(Calendar.MILLISECOND, 0)
                if (!after(now)) add(Calendar.DAY_OF_YEAR, 1)
            }
            val initialDelayMs = (nextMidnight.timeInMillis - now.timeInMillis).coerceAtLeast(1000L)
            val workRequest = PeriodicWorkRequestBuilder<MidnightBalanceWorker>(24, TimeUnit.HOURS)
                .setInitialDelay(initialDelayMs, TimeUnit.MILLISECONDS)
                .build()
            WorkManager.getInstance(applicationContext).enqueueUniquePeriodicWork(
                "midnight_balance_worker",
                ExistingPeriodicWorkPolicy.UPDATE,
                workRequest
            )
        } catch (e: Exception) {
            e.printStackTrace()
        }
    }
}

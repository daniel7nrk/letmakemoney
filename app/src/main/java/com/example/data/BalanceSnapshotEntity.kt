package com.example.data

import androidx.room.Entity
import androidx.room.PrimaryKey

@Entity(tableName = "balance_snapshots")
data class BalanceSnapshotEntity(
    @PrimaryKey val dateKey: String, // Local date YYYY-MM-DD at 00:00
    val momoBalance: Double,
    val bkBalance: Double,
    val combinedBalance: Double,
    val recordedAtMillis: Long,
    val source: String // "00:00 Auto", "Manual Init", "00:00 Manual"
)

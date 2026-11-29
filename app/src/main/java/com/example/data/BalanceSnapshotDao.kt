package com.example.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import kotlinx.coroutines.flow.Flow

@Dao
interface BalanceSnapshotDao {
    @Query("SELECT * FROM balance_snapshots ORDER BY dateKey DESC")
    fun getAllSnapshots(): Flow<List<BalanceSnapshotEntity>>

    @Query("SELECT * FROM balance_snapshots ORDER BY dateKey DESC")
    suspend fun getAllSnapshotsList(): List<BalanceSnapshotEntity>

    @Query("SELECT * FROM balance_snapshots WHERE dateKey = :dateKey LIMIT 1")
    suspend fun getSnapshotByDateKey(dateKey: String): BalanceSnapshotEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertSnapshot(snapshot: BalanceSnapshotEntity)
}

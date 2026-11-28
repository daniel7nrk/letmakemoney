package com.example

import android.content.Context
import androidx.room.Room
import androidx.test.core.app.ApplicationProvider
import com.example.data.AppDatabase
import com.example.data.TransactionImportParser
import kotlinx.coroutines.runBlocking
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Before
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [36])
class TransactionImportParserTest {

    private lateinit var context: Context
    private lateinit var database: AppDatabase

    @Before
    fun setUp() {
        context = ApplicationProvider.getApplicationContext()
        database = Room.inMemoryDatabaseBuilder(context, AppDatabase::class.java)
            .allowMainThreadQueries()
            .build()
    }

    @After
    fun tearDown() {
        database.close()
    }

    @Test
    fun testParseUserExportedCsvFormatAndUpsert() = runBlocking {
        val csv = "\uFEFFID,Date,Merchant,Category,Source,Status,Amount,Currency,Fee,FeeCategory\n" +
            "\"209\",\"2026-11-28 12:48:56\",\"Ngoyi Christelle D Musumba\",\"Bills\",\"SMS\",\"CONFIRMED\",10000.0,\"RWF\",100.0,\"Transaction Fee\"\n" +
            "\"208\",\"2026-11-27 17:51:32\",\"Valence TWAGIRUMUKIZA\",\"Bills\",\"SMS\",\"CONFIRMED\",800.0,\"RWF\",20.0,\"Transaction Fee\"\n" +
            "\"207\",\"2026-11-27 17:24:38\",\"CHICHEN HALAAL BUTCHER LTD 016\",\"Bills\",\"SMS\",\"CONFIRMED\",8000.0,\"RWF\",0.0,\"Transaction Fee\"\n" +
            "\"206\",\"2026-11-27 17:13:55\",\"Maliane MUKARUGINA\",\"Bills\",\"SMS\",\"CONFIRMED\",20200.0,\"RWF\",250.0,\"Transaction Fee\""

        val parsed = TransactionImportParser.parse(csv)
        assertEquals(4, parsed.size)
        assertEquals(209L, parsed[0].id)
        assertEquals("Ngoyi Christelle D Musumba", parsed[0].merchant)
        assertEquals(10000.0, parsed[0].amount, 0.001)
        assertEquals(100.0, parsed[0].fee, 0.001)
        assertEquals("RWF", parsed[0].currency)
        assertEquals("Transaction Fee", parsed[0].feeCategory)

        val dao = database.transactionDao()
        dao.insertTransactions(parsed)
        assertEquals(4, dao.getAllTransactionsList().size)

        // Re-upload updated CSV for ID 209 -> must update in-place without duplicating
        val updatedCsv = "ID,Date,Merchant,Category,Source,Status,Amount,Currency,Fee,FeeCategory\n" +
            "\"209\",\"2026-11-28 12:48:56\",\"Ngoyi Christelle D Musumba\",\"Food & Dining\",\"SMS\",\"CONFIRMED\",15000.0,\"RWF\",150.0,\"Transaction Fee\""
        val reparsed = TransactionImportParser.parse(updatedCsv)
        dao.insertTransactions(reparsed)

        val allAfter = dao.getAllTransactionsList()
        assertEquals(4, allAfter.size)
        val updated209 = dao.getTransactionById(209L)
        assertEquals(15000.0, updated209?.amount ?: 0.0, 0.001)
        assertEquals("Food & Dining", updated209?.category)
    }

    @Test
    fun testParseAndroidJsonArrayExport() {
        val json = """
            [
              {
                "id": "209",
                "date": "2026-11-28T12:48:56Z",
                "merchant": "Ngoyi Christelle D Musumba",
                "category": "Bills",
                "source": "SMS",
                "status": "CONFIRMED",
                "amount": 10000.0,
                "currency": "RWF",
                "fee": 100.0,
                "feeCategory": "Transaction Fee"
              }
            ]
        """.trimIndent()

        val parsed = TransactionImportParser.parse(json)
        assertEquals(1, parsed.size)
        assertEquals(209L, parsed[0].id)
        assertEquals(10000.0, parsed[0].amount, 0.001)
    }
}

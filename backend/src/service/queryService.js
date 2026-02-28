const { Pool } = require('pg')
const { POSTGRESQL_URI } = require('../config/serverConfig')

const pool = new Pool({ connectionString: POSTGRESQL_URI })

const executeQuery = async (sql, assignment) => {
  
  const blocked = ['DROP', 'DELETE', 'INSERT', 'UPDATE', 'ALTER', 'TRUNCATE', 'CREATE', 'GRANT', 'REVOKE']
  const upperSql = sql.trim().toUpperCase()
  if (blocked.some(k => upperSql.startsWith(k))) {
    throw new Error('Only SELECT queries are allowed')
  }

  const schemaName = `sandbox_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
  const client = await pool.connect()

  try {
   
    await client.query(`CREATE SCHEMA ${schemaName}`)
    await client.query(`SET search_path TO ${schemaName}`)

    
    for (const table of assignment.sampleTables) {
      const colDefs = table.columns
        .map(c => `"${c.columnName}" ${c.dataType}`)
        .join(', ')

      await client.query(`CREATE TABLE "${table.tableName}" (${colDefs})`)

      for (const row of table.rows) {
        const values = table.columns.map(c => row[c.columnName])
        const placeholders = values.map((_, i) => `$${i + 1}`).join(', ')
        const cols = table.columns.map(c => `"${c.columnName}"`).join(', ')
        await client.query(
          `INSERT INTO "${table.tableName}" (${cols}) VALUES (${placeholders})`,
          values
        )
      }
    }

 
    const [userResult, expectedResult] = await Promise.all([
      client.query(sql),
      client.query(assignment.expectedQuery)
    ])

    const isCorrect = compareResults(userResult.rows, expectedResult.rows)

    return {
      columns:    userResult.fields.map(f => f.name),
      rows:       userResult.rows,
      rowCount:   userResult.rowCount,
      isCorrect,
    }

  } catch (error) {
    throw new Error(error.message)
  } finally {
    await client.query(`DROP SCHEMA IF EXISTS ${schemaName} CASCADE`)
    client.release()
  }
}


const compareResults = (userRows, expectedRows) => {

  if (userRows.length !== expectedRows.length) return false

  // column count must match
  if (userRows.length > 0 && expectedRows.length > 0) {
    const userColCount     = Object.keys(userRows[0]).length
    const expectedColCount = Object.keys(expectedRows[0]).length
    if (userColCount !== expectedColCount) return false
  }

  const normalizeRow = (row) =>
    Object.values(row)
      .map(v => String(v).trim().toLowerCase())
      .sort((a, b) => {
        const numA = Number(a)
        const numB = Number(b)
        if (!isNaN(numA) && !isNaN(numB)) return numA - numB
        return a.localeCompare(b)
      })

  const normalizeAll = (rows) =>
    rows
      .map(normalizeRow)
      .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)))

  return JSON.stringify(normalizeAll(userRows)) === JSON.stringify(normalizeAll(expectedRows))
}

module.exports = { executeQuery, compareResults }
const SampleDataViewer=({ sampleTables })=> {
  if (!sampleTables || sampleTables.length === 0) return null

  return (
    <div className="sample-viewer">
      {sampleTables.map((table, i) => (
        <div key={i} className="tbl-block">
          <div className="tbl-block__name">⬡ {table.tableName}</div>
          <div className="tbl-wrap">
            <table className="dtbl">
              <thead>
                <tr>
                  {table.columns.map((col, j) => (
                    <th key={j}>{col.columnName}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, k) => (
                  <tr key={k}>
                    {table.columns.map((col, l) => (
                      <td key={l}>{String(row[col.columnName] ?? '')}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SampleDataViewer
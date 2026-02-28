const ResultsTable=({ result, error, loading }) =>{
 if (loading) return <p className="results__empty">⏳ Running query...</p>

  if (error) {
    return (
      <div className="results__error">
        <span>❌</span> {error}
      </div>
    )
  }

  if (!result) return <p className="results__empty">Run a query to see results here.</p>

  if (result.rows.length === 0) {
    return <p className="results__empty">{error}</p>
  }

  return (
    <div>
          
      {result.isCorrect === true && (
        <div className="verdict verdict--correct">
          🎉 Correct Answer! Your query matches the expected output.
        </div>
      )}
      {result.isCorrect === false && (
        <div className="verdict verdict--wrong">
          {error || '❌ Wrong Answer. Your query did not produce the expected results.'}
        </div>
      )}

      <table className="dtbl">
        <thead>
          <tr>
            {result.columns.map((col, i) => (
              <th key={i}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {result.rows.map((row, i) => (
            <tr key={i}>
              {result.columns.map((col, j) => (
                <td key={j}>{String(row[col] ?? '')}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ResultsTable
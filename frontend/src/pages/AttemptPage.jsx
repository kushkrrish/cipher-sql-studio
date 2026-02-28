import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Editor from '@monaco-editor/react'
import { getAssignmentById, executeQuery, getHint } from '../services/api'
import SampleDataViewer from '../components/SampleDataViewer'
import ResultsTable from '../components/resultsTable'
import HintBox from '../components/HintBox'


const AttemptPage=()=> {
  const { id } = useParams()
  const navigate = useNavigate()

  const [assignment, setAssignment] = useState([])
  const [sql, setSql] = useState(null)
  const [result, setResult] = useState(null)
  const [queryError, setQueryError] = useState(null)
  const [hint, setHint] = useState(null)
  const [hintLoading, setHintLoading] = useState(false)
  const [running, setRunning] = useState(false)
  const [activePanel, setActivePanel] = useState('left')


  const fetchAssignment = async () => {
    try {
      const res = await getAssignmentById(id)
      setAssignment(res.data.data)
    } catch (err) {
      navigate('/')
    }
  }

  useEffect(() => {
    fetchAssignment()
  }, [id])

  const handleRun = async () => {
    setRunning(true)
    setResult(null)
    setQueryError(null)
    setActivePanel('right')

    try {
      const res = await executeQuery(sql, id,queryError)
      setResult(res.data.data)
    } catch (err) {
       const message =
      err.response?.data?.message || 
      err.response?.data?.error ||   
      err.message ||                   
      'Something went wrong'
        setQueryError(message)
    } finally {
      setRunning(false)
     
    }
  }

  const handleHint = async () => {
    setHintLoading(true)
    setHint(null)
        
    try {
      const res = await getHint(id, sql)
      setHint(res.data.data)
    } catch (err) {
      setHint('Could not fetch hint. Please try again.'+err?.message);
    } finally {
      setHintLoading(false)
      setQueryError(null)
    }
  }

  if (!assignment) {
    return <div className="attempt__loading">Loading assignment...</div>
  }

  return (
    <div className="attempt">

      <div className="panel-tabs">
        <button
          className={`panel-tab ${activePanel === 'left' ? 'active' : ''}`}
          onClick={() => setActivePanel('left')}
        >
          📋 Problem
        </button>
        <button
          className={`panel-tab ${activePanel === 'right' ? 'active' : ''}`}
          onClick={() => setActivePanel('right')}
        >
          💻 Editor
        </button>
      </div>

      <div className={`attempt__left ${activePanel === 'left' ? 'panel--active' : ''}`}>
        <div className="left-top">
          <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
          <span className={`tag tag--`}>
            {assignment.description}
          </span>
        </div>
        <div className="left-body">
          <div className="prob-box">
            <div className="prob-box__label">📌 Problem Statement</div>
            <h2 className="prob-box__title">{assignment.title}</h2>
            <p className="prob-box__desc">{assignment.question}</p>
          </div>
          <div className="data-label">Sample Data</div>
          <SampleDataViewer sampleTables={assignment.sampleTables} />
        </div>
      </div>

      <div className={`attempt__right ${activePanel === 'right' ? 'panel--active' : ''}`}>
        <div className="editor-toolbar">
          <button
            className="run-btn"
            onClick={handleRun}
            disabled={running}
          >
            {running ? '⏳ Running...' : '▶ Run Query'}
          </button>
          <button
            className="hint-btn"
            onClick={handleHint}
            disabled={hintLoading}
          >
            {hintLoading ? 'Thinking...' : '💡 Get Hint'}
          </button>
          <div className="tb-spacer" />
          <div className="tb-info">
            <div className="status-dot" />
            PostgreSQL · Live
          </div>
        </div>

        <div className="editor-wrap">
          <Editor
            height="100%"
            defaultLanguage="sql"
            theme="vs-dark"
            value={sql}
            onChange={val => setSql(val || '')}
            options={{
              fontSize: 13,
              fontFamily: 'Fira Code, monospace',
              minimap: { enabled: false },
              scrollBeyondLastLine: false,
              wordWrap: 'on',
              padding: { top: 12, bottom: 12 },
            }}
          />
        </div>

        <HintBox hint={hint} loading={hintLoading} />

        <div className="results-area">
          <div className="results-head">
            <span className="results-head__title">Query Results</span>
            {result && (
              <span className="results-head__badge">
                ✓ {result.rowCount} row{result.rowCount !== 1 ? 's' : ''}
              </span>
            )}
          </div>
          <div className="results-body">
            <ResultsTable result={result} error={queryError} loading={running} />
          </div>
        </div>
      </div>

    </div>
  )
}

export default AttemptPage
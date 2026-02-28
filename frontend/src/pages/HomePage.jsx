import { useEffect, useState } from 'react'
import { getAllAssignments } from '../services/api'
import AssignmentCard from '../components/AssignmentCard'

const FILTERS = ['All', 'Easy', 'Medium', 'Hard']

const HomePage=()=> {
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await getAllAssignments()
        setAssignments(res.data.data)
      } catch (err) {
        setError('Failed to load assignments. Is the server running?')
      } finally {
        setLoading(false)
      }
    }

    fetchAssignments()
  }, [])

  const filtered = assignments.filter(a =>
    activeFilter === 'All' ? true : a.description === activeFilter
  )

  return (
    <div className="home">

      <div className="hero">
        <div className="hero__circles" />
        <div className="hero__circles2" />
        <div className="hero__eyebrow">✦ SQL Practice Platform</div>
        <h1 className="hero__title">
          Practice SQL.<br />Build Confidence.
        </h1>
        <p className="hero__sub">
          Write real SQL queries against live data. Get smart hints when stuck.
          Learn by doing — not watching.
        </p>
        <div className="hero__stats">
          <div className="hstat">
            <div className="hstat__n">{assignments.length}</div>
            <div className="hstat__l">Problems</div>
          </div>
          <div className="hstat">
            <div className="hstat__n">{assignments.filter(a => a.description === 'Easy').length}</div>
            <div className="hstat__l">Easy</div>
          </div>
          <div className="hstat">
            <div className="hstat__n">{assignments.filter(a => a.description === 'Medium').length}</div>
            <div className="hstat__l">Medium</div>
          </div>
          <div className="hstat">
            <div className="hstat__n">{assignments.filter(a => a.description === 'Hard').length}</div>
            <div className="hstat__l">Hard</div>
          </div>
        </div>
      </div>

      <div className="filter-bar">
        <span className="filter-label">Filter:</span>
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-btn filter-btn--${f.toLowerCase()} ${activeFilter === f ? 'active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f === 'Easy' && '🟢 '}
            {f === 'Medium' && '🟡 '}
            {f === 'Hard' && '🔴 '}
            {f === 'All' ? 'All Problems' : f}
          </button>
        ))}
      </div>

      <div className="section-head">
        <span className="section-title">Assignments</span>
        <span className="count-badge">
          {filtered.length} problem{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      {loading && <p className="home__loading">Loading assignments...</p>}
      {error && <p className="home__error">{error}</p>}

      {!loading && !error && (
        <>
          <div className="cards-grid">
            {filtered.map((a, i) => (
              <AssignmentCard key={a._id} assignment={a} index={i} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="no-results">No problems found for this difficulty</p>
          )}
        </>
      )}

    </div>
  )
}

export default HomePage
const HintBox=({ hint, loading })=> {
  if (!loading && !hint) return null

  return (
    <div className="hint-strip">
      <div className="hint-bubble">
        <div className="hint-icon">💡</div>
        <div className="hint-content">
          <div className="hint-content__label">Hint</div>
          <div className="hint-content__text">
            {loading ? 'Thinking...' : hint}
            {console.log('Rendering HintBox with hint:', hint, 'and loading:', loading)}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HintBox
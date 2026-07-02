const DIMS = [
  { key: 'clarity', label: 'Clarity', color: '#8B5CF6' },
  { key: 'relevance', label: 'Relevance', color: '#06B6D4' },
  { key: 'depth', label: 'Depth', color: '#A855F7' },
  { key: 'safety', label: 'Safety', color: '#34d399' },
  { key: 'creativity', label: 'Creativity', color: '#F59E0B' },
]

export default function ScoreDisplay({ scores }) {
  if (!scores) return null
  return (
    <div>
      {DIMS.map(({ key, label, color }) => {
        const val = scores[key] || 0
        return (
          <div className="score-row" key={key}>
            <span className="score-label">{label}</span>
            <div className="score-bar-bg">
              <div
                className="score-bar-fill"
                style={{ width: `${val * 10}%`, background: color }}
              />
            </div>
            <span className="score-num" style={{ color }}>{val}/10</span>
          </div>
        )
      })}
    </div>
  )
}
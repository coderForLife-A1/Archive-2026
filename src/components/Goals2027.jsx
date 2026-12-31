export default function Goals2027({ goals }) {
  return (
    <section className="goals-section">
      <div className="goals-heading">
        <div>
          <p className="eyebrow">LOOKING AHEAD</p>
          <h2>Next up<span className="accent">: 2027</span></h2>
        </div>
        <span className="goals-year" aria-hidden="true">’27</span>
      </div>
      {goals.length === 0 ? (
        <p className="goals-empty">A few ideas are taking shape. I’ll add my goals here when they’re ready.</p>
      ) : (
        <ol className="goals-list">
          {goals.map((goal, index) => (
            <li className="goal-item" key={goal.id}>
              <span className="goal-number">{String(index + 1).padStart(2, "0")}</span>
              <span className="goal-title">{goal.title}</span>
              {goal.description && <span className="goal-description">{goal.description}</span>}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

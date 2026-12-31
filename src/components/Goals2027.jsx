export default function Goals2027({ goals }) {
  return (
    <section className="goals-section" aria-labelledby="goals-title">
      <div className="goals-heading">
        <div>
          <p className="eyebrow">NEXT CYCLE / EXECUTION LIST</p>
          <h2 id="goals-title">// 2027 Mandate</h2>
        </div>
        <span className="goals-year" aria-hidden="true">’27</span>
      </div>
      <ol className="goals-list">
        {goals.map((goal, index) => (
          <li className="goal-item" key={goal.id}>
            <span className="goal-number">{String(index + 1).padStart(2, "0")}</span>
            <span className="goal-copy">
              <span className="goal-title">{goal.title}</span>
              {goal.description && <span className="goal-description">{goal.description}</span>}
            </span>
          </li>
        ))}
      </ol>
      <footer className="goals-footer">
        Built as a static, local-first archive for the DEV New Year Challenge.
      </footer>
    </section>
  );
}

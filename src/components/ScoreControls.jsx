export default function ScoreControls({homeTeam,awayTeam,addHomePoints,addAwayPoints}) {
    return (
      <>
        <div className="card">
          <h2>Update Score</h2>
          <section>
            <h3>{homeTeam}</h3>
            <button onClick={() => addHomePoints(6)}>Touchdown</button>
            <button onClick={() => addHomePoints(3)}>Field Goal</button>
            <button onClick={() => addHomePoints(1)}>Extra Point</button>
            <button onClick={() => addHomePoints(2)}>Safety</button>
          </section>
          <section>
            <h3>{awayTeam}</h3>
            <button onClick={() => addAwayPoints(6)}>Touchdown</button>
            <button onClick={() => addAwayPoints(3)}>Field Goal</button>
            <button onClick={() => addAwayPoints(1)}>Extra Point</button>
            <button onClick={() => addAwayPoints(2)}>Safety</button>
          </section>
        </div>
      </>
    );
}

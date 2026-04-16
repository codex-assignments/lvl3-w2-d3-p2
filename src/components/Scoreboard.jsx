export default function Scoreboard({homeTeam, awayTeam, homeScore, awayScore}) {
    return (
      <>
        <div className="card">
          <h2>Scoreboard</h2>
          <p>
            {homeTeam}: {homeScore}
          </p>
          <p>
            {awayTeam}: {awayScore}
          </p>
        </div>
      </>
    );
}
import { useState } from "react";

import "./App.css";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";
import ScoreControls from "./components/ScoreControls";

function App() {
  const homeTeam = "Tigers";
  const awayTeam = "Eagle";
  const [homeScore, setHomeScore] = useState(0);
  const [awayScore, setAwayScore] = useState(0);

  function addHomePoints(points) {
    setHomeScore(homeScore + points)
  }

  function addAwayPoints(points) {
    setAwayScore(awayScore + points)
  }
    
  return (
    <>
      <Header
        homeTeam={homeTeam}
        awayTeam={awayTeam} />
      <Scoreboard
        homeTeam={homeTeam}
        awayTeam={awayTeam}
        awayScore={awayScore}
        homeScore={homeScore} />
      <ScoreControls
        homeTeam={homeTeam}
        awayTeam={awayTeam}
        addAwayPoints={addAwayPoints}
      addHomePoints={addHomePoints}/>
    </>
  )
}

export default App;

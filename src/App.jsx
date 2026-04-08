import { useState } from 'react'
import './App.css'

function App() {
  const [userMove, setUserMove] = useState("")
  const [compMove, setCompMove] = useState("")
  const [result, setResult] = useState("");
  const [rounds, setRounds] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);



  let emojistate= {"Rock": "🪨", "Paper" : "📄" , "Scissors": "✂️"}
  function generateMove(){
    let value= Math.random();
    if(value<0.34){
      return "Rock"
    } else if (value<0.67){
      return "Paper"
    }else{
      return "Scissors"
    }
  }



  const determineWinner = (user, comp) => {
    if (user === comp) return "draw";

    if (
      (user === "Rock" && comp === "Scissors") ||
      (user === "Paper" && comp === "Rock") ||
      (user === "Scissors" && comp === "Paper")
    ) {
      return "win";
    }

    return "lose";
  };



  function handleClick(umove){
    const cpmove=generateMove()
    setCompMove(cpmove)
    setUserMove(umove)
    const outcome = determineWinner(umove, cpmove);

     if (outcome === "win") setResult("You won this round.");
    else if (outcome === "lose") setResult("Computer won this round.");
    else setResult("It's a draw.");

    setRounds((prev) => prev + 1);

    if (outcome === "win") setStreak((prev) => prev + 1);
    else setStreak(0);

    const newEntry = { UserMove : umove, ComputerMove: cpmove, Outcome: outcome  };
    setHistory((prev) => [newEntry, ...prev]);

  }



  const resetGame = () => {
    setUserMove("");
    setCompMove("");
    setResult("");
    setRounds(0);
    setHistory([]);
    setStreak(0);
  }
  


  return (
    <div className="container">
      <h1>Rock • Paper • Scissors</h1>

      <div className="stats">
        <p>Rounds: {rounds}</p>
        <p>Win Streak: {streak}</p>
      </div>

       <div className="buttons">
        <button onClick={() => handleClick("Rock")}>Rock 🪨</button>
        <button onClick={() => handleClick("Paper")}>Paper 📄</button>
        <button onClick={() => handleClick("Scissors")}>Scissor ✂️</button>
      </div>

       <div className="result">
        {userMove && (
          <>
            <p>
              You: {emojistate[userMove]} {userMove}
            </p>
            <p>
              Computer: {emojistate[compMove]} {compMove}
            </p>
            <h2>{result}</h2>
          </>
        )}
      </div>

      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>

      <div className="history">
        <h3>Recent Moves</h3>

        {history.length === 0 ? <p>No rounds played yet.</p> : (history.map((item, index) => {
          const resultText =item.Outcome === "win"? "You won": item.Outcome === "lose"? "Computer won": "Draw";
          return (
            <div key={index} className="history-item">
                <div>
                  You: {emojistate[item.UserMove]} {item.UserMove}
                </div>
                <div>
                  Computer: {emojistate[item.ComputerMove]} {item.ComputerMove}
                </div>
                <div className="result-tag">{resultText}</div>
            </div>
            );
          }))
        }
      </div>

    </div>
  )
}

export default App

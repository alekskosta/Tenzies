import { useState, useEffect } from "react";
import "./App.css";
import Die from "./Die";
import Confetti from "react-confetti";

function App() {
  const [dice, setDice] = useState(allNewDice());
  const [tenzies, setTenzies] = useState(false);

  function allDiceHeld() {
    return dice.every((die) => die.isHeld);
  }

  function allDiceSameValue() {
    const firstValue = dice[0].value;
    return dice.every((die) => die.value === firstValue);
  }

  function allNewDice() {
    const newArray = [];
    for (let i = 0; i < 10; i++) {
      const randomNumber = Math.floor(Math.random() * 6) + 1;
      newArray.push({
        value: randomNumber,
        key: 1 + i,
        isHeld: false,
      });
    }
    return newArray;
  }

  function rollDice() {
    const newDice = dice.map((die) => {
      if (!die.isHeld) {
        return {
          ...die,
          value: Math.floor(Math.random() * 6) + 1,
        };
      } else {
        return die;
      }
    });

    if (allDiceHeld() && allDiceSameValue()) {
      setTenzies(true);
    } else {
      setTenzies(false);
    }

    setDice(newDice);
  }

  useEffect(() => {
    if (allDiceHeld() && allDiceSameValue()) {
      setTenzies(true);
    }
  }, [dice]);

  function holdDice(key) {
    setDice((prevDice) =>
      prevDice.map((die) => {
        return key === die.key ? { ...die, isHeld: !die.isHeld } : die;
      })
    );
  }

  const diceElements = dice.map((item) => {
    return (
      <Die
        value={item.value}
        key={item.key}
        isHeld={item.isHeld}
        hold={() => holdDice(item.key)}
      />
    );
  });

  function resetGame() {
    setDice(allNewDice());
    setTenzies(false);
  }

  return (
    <main>
      {tenzies ? (
        <>
          <Confetti />
          <h1 className="text">Congratz! :) </h1>
        </>
      ) : (
        <>
          <h1>Tenzies</h1>
          <p className="text">
            Roll until all dice are the same. Click each die to freeze it at its
            current value between rolls.
          </p>
        </>
      )}
      <div className="dice-container">{diceElements}</div>
      <button onClick={tenzies ? resetGame : rollDice}>
        {tenzies ? "New Game" : "Roll"}
      </button>
    </main>
  );
}

export default App;

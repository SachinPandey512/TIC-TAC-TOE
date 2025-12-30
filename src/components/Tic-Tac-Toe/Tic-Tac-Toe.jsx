import React, { useState, useRef } from "react"; // ✅ added useRef
import "./Tic-Tac-Toe.css";

import circle_icon from "../../assets/circle.png";
import cross_icon from "../../assets/cross.png";

let data = ["", "", "", "", "", "", "", "", ""];

const TicTacToe = () => {
  let [count, setcount] = useState(0);
  let [lock, setlock] = useState(false);
  let [winner, setWinner] = useState(""); // ✅ added state to track winner
  let titleRef = useRef(null);

  const toggle = (e, num) => {
    if (lock) return;
    if (data[num] !== "") return;

    if (count % 2 === 0) {
      e.target.innerHTML = `<img src="${cross_icon}" />`;
      data[num] = "X";
      setcount(count + 1);
    } else {
      e.target.innerHTML = `<img src="${circle_icon}" />`;
      data[num] = "O";
      setcount(count + 1);
    }

    checkWin();
  };

  const checkWin = () => {
    // ROWS
    if (data[0] === data[1] && data[1] === data[2] && data[2] !== "") {
      won(data[2]);
    } else if (data[3] === data[4] && data[4] === data[5] && data[5] !== "") {
      won(data[5]);
    } else if (data[6] === data[7] && data[7] === data[8] && data[8] !== "") {
      won(data[8]);
    }

    // COLUMNS
    else if (data[0] === data[3] && data[3] === data[6] && data[6] !== "") {
      won(data[6]);
    } else if (data[1] === data[4] && data[4] === data[7] && data[7] !== "") {
      won(data[7]);
    } else if (data[2] === data[5] && data[5] === data[8] && data[8] !== "") {
      won(data[8]);
    }

    // DIAGONALS
    else if (data[0] === data[4] && data[4] === data[8] && data[8] !== "") {
      won(data[8]);
    } else if (data[2] === data[4] && data[4] === data[6] && data[6] !== "") {
      won(data[6]);
    }

    // OPTIONAL: check for tie
    else if (!data.includes("")) {
      titleRef.current.innerHTML = "It's a Tie!";
      setlock(true);
    }
  };

  const won = (winner) => {
    setlock(true);
    setWinner(winner);

    if (winner === "X") {
      titleRef.current.innerHTML = `Congratulations: <img src="${cross_icon}" />`;
    } else if (winner === "O") {
      titleRef.current.innerHTML = `Congratulations: <img src="${circle_icon}" />`;
    }
  };

  const resetGame = () => {
    data = ["", "", "", "", "", "", "", "", ""];
    setcount(0);
    setlock(false);
    setWinner("");
    titleRef.current.innerHTML = "Tic Tac Toe Game In <span>React</span>";

    document.querySelectorAll(".boxes").forEach((box) => {
      box.innerHTML = "";
    });
  };

  return (
    <div className="container">
      <h1 className="title" ref={titleRef}>
        Tic Tac Toe Game In <span>React</span>
      </h1>

      <div className="board">
        <div className="row1">
          <div className="boxes" onClick={(e) => toggle(e, 0)}></div>
          <div className="boxes" onClick={(e) => toggle(e, 1)}></div>
          <div className="boxes" onClick={(e) => toggle(e, 2)}></div>
        </div>

        <div className="row2">
          <div className="boxes" onClick={(e) => toggle(e, 3)}></div>
          <div className="boxes" onClick={(e) => toggle(e, 4)}></div>
          <div className="boxes" onClick={(e) => toggle(e, 5)}></div>
        </div>

        <div className="row3">
          <div className="boxes" onClick={(e) => toggle(e, 6)}></div>
          <div className="boxes" onClick={(e) => toggle(e, 7)}></div>
          <div className="boxes" onClick={(e) => toggle(e, 8)}></div>
        </div>
      </div>

      <button className="reset" onClick={resetGame}>
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;

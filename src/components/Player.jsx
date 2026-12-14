//
import React, { useState } from "react";

function Player({ initialName, symbol, isActive, onChangeName }) {
  const [isEditing, setIsEditing] = useState(false);
  const [playerName, setPlayerName] = useState(initialName);

  function clickHandler() {
    setIsEditing((editing) => !editing);
    if (isEditing) {
      onChangeName(symbol, playerName);
    }
  }

  function changeHandler(event) {
    setPlayerName(event.target.value);
  }

  let enablePlayerName = <span className="player-name">{playerName}</span>;

  if (isEditing) {
    enablePlayerName = (
      <input type="text" required value={playerName} onChange={changeHandler} />
    );
  }

  return (
    <li className={isActive ? "active" : null}>
      <span className="player">
        {enablePlayerName}
        <span className="player-symbol">{symbol}</span>
        <button onClick={clickHandler}>{isEditing ? "Save" : "Edit"}</button>
      </span>
    </li>
  );
}

export default Player;

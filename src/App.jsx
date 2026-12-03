import { useState } from "react";
import imagePath from "./assets/Netherlandish_Proverbs.jpg";
import "./App.css";
import { FindCircle } from "./components/findCircle";
import { CharactorList } from "./components/CharacterList";
import { TargetBox } from "./components/TargetBox";
import { list } from "./assets/characterList";

function App() {
  const [coordinate, setCoordinate] = useState(null);
  const [clientCoor, setClientCoor] = useState(null);
  const radius = 5;

  const handleCoordinate = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setCoordinate({ x, y });
    setClientCoor({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="w-screen flex relative justify-center gap-4">
      <div className="relative w-fit h-fit">
        <img
          onClick={handleCoordinate}
          src={imagePath}
          alt="Netherlandish Proverbs"
        />
        {coordinate && (
          <>
            {" "}
            <FindCircle
              top={coordinate.y}
              left={coordinate.x}
              radius={radius}
            />
          </>
        )}
      </div>
      {clientCoor && (
        <TargetBox
          top={clientCoor.y}
          left={clientCoor.x}
          radius={radius}
          list={list}
        />
      )}
      <CharactorList list={list} />
    </div>
  );
}

export default App;

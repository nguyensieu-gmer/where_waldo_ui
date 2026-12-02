import { useState } from "react";
import imagePath from "./assets/Netherlandish_Proverbs.jpg";
import "./App.css";
import { FindCircle } from "./components/findCircle";
import { CharactorList } from "./components/CharacterList";
import { TargetBox } from "./components/TargetBox";

function App() {
  const [count, setCount] = useState(0);
  const [coordinate, setCoordinate] = useState(null);
  const radius = 5;

  const handleCoordinate = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setCoordinate({ x, y });
  };

  return (
    <div className="w-screen flex justify-center gap-4">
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
            <TargetBox top={coordinate.y} left={coordinate.x} radius={radius} />
          </>
        )}
      </div>
      <CharactorList />
    </div>
  );
}

export default App;

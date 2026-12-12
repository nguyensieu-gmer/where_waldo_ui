import { useEffect, useRef, useState } from "react";
import "./App.css";
import { CharactorList } from "./components/CharacterList";
import { TargetBox } from "./components/TargetBox";
import { ImagePlayGround } from "./components/ImagePlayGround";

function App() {
  const [coordinate, setCoordinate] = useState(null);
  const [clientCoor, setClientCoor] = useState(null);
  const [charList, setCharList] = useState([]);
  const [foundedChar, setFoundedChar] = useState([]);
  const urlapi = import.meta.env.VITE_API_URL || "?";
  const image = {
    id: 3,
    name: "Netherlandish Proverbs",
    height: 680,
    width: 960,
    url: "https://res.cloudinary.com/srjxbyag/image/upload/v1796540801/where_waldo_top/1796540798353_sdu4df.jpg",
    public_id: "where_waldo_top/1796540798353_sdu4df",
    resource_type: "image",
  };

  const imgRef = useRef(null);
  const radius = 5;

  const handleCoordinate = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    console.log(x, y);

    setCoordinate({ x, y });
    setClientCoor({ x: e.clientX, y: e.clientY });
  };
  const handleClickAway = (e) => {
    if (e.target !== imgRef.current) {
      setCoordinate(null);
      setClientCoor(null);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    const fetchedData = async () => {
      try {
        const res = await fetch(`${urlapi}/api/character/${image.id}`, {
          method: "get",
          credentials: "include",
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || "Failed");
        }
        setCharList(data.characters);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Fetch failed:", error);
        }
      }
    };
    fetchedData();

    return () => controller.abort();
  }, [image.id, urlapi]);

  return (
    <div
      onClick={handleClickAway}
      className="w-screen flex relative justify-center gap-4"
    >
      <ImagePlayGround
        radius={radius}
        coordinate={coordinate}
        foundedChar={foundedChar}
        handleCoordinate={handleCoordinate}
        image={image}
        imgRef={imgRef}
      />
      {clientCoor && (
        <TargetBox
          top={clientCoor.y}
          left={clientCoor.x}
          coordinate={coordinate}
          radius={radius}
          list={charList}
          setFoundedChar={setFoundedChar}
          foundedChar={foundedChar}
        />
      )}
      <CharactorList list={charList} />
    </div>
  );
}

export default App;

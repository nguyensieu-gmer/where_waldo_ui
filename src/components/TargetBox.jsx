export function TargetBox({
  top,
  left,
  radius,
  list,
  coordinate,
  setFoundedChar,
  foundedChar,
}) {
  const url = import.meta.env.VITE_API_URL || "?";
  const handleClick = async (charId) => {
    try {
      const res = await fetch(`${url}/api/character/${charId}/check`, {
        method: "post",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          positionX: coordinate.x,
          positionY: coordinate.y,
        }),
      });
      const data = await res.json();
      console.log(data);
      if (!res.ok) {
        throw new Error(data.message || "Failed");
      }
      if (data.isCorrect) {
        setFoundedChar((prev) => [
          ...prev,
          { id: charId, positionX: coordinate.x, positionY: coordinate.y },
        ]);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      style={{ top: `${top}px`, left: `calc(${left}px + ${radius}vw)` }}
      className="absolute flex flex-col p-4 bg-pink-500"
    >
      {list &&
        list.map((item) => {
          if (!foundedChar.find((char) => char.id === item.id))
            return (
              <button
                onClick={() => handleClick(item.id)}
                className="bg-purple-600 hover:bg-purple-400"
                key={item.id}
              >
                {item.name}
              </button>
            );
        })}
    </div>
  );
}

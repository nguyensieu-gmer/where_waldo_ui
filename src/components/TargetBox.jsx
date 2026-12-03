export function TargetBox({ top, left, radius, list }) {
  return (
    <div
      style={{ top: `${top}px`, left: `calc(${left}px + ${radius}vw)` }}
      className="absolute flex flex-col p-4 bg-pink-500"
    >
      {list &&
        list.map((item) => {
          return (
            <button className="bg-purple-600 hover:bg-purple-400" key={item.id}>
              {item.name}
            </button>
          );
        })}
    </div>
  );
}

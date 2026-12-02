import { list } from "../assets/characterList";
export function TargetBox({ top, left, radius }) {
  return (
    <div
      style={{ top: `${top}%`, left: `calc(${left}% + ${radius}vw)` }}
      className="absolute flex flex-col"
    >
      {list &&
        list.map((item) => {
          return <button>{item.name}</button>;
        })}
    </div>
  );
}

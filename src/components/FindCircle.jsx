export function FindCircle({ top, left, radius }) {
  return (
    <div
      style={{
        top: `calc(${top}% - ${radius / 2}vw)`,
        left: `calc(${left}% - ${radius / 2}vw)`,
        width: `${radius}vw`,
        height: `${radius}vw`,
      }}
      // notice: write in tailwind later
      className={`rounded-full absolute outline-dashed outline-purple-700`}
    ></div>
  );
}

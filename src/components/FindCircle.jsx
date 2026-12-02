export function FindCircle({ top, left, radius }) {
  console.log(top, left);
  return (
    <div
      style={{
        top: `calc(${top}% - ${radius / 2}vw)`,
        left: `calc(${left}% - ${radius / 2}vw)`,
      }}
      className={`w-[${radius}vw] h-[${radius}vw] rounded-full absolute outline-dashed outline-purple-700`}
    ></div>
  );
}

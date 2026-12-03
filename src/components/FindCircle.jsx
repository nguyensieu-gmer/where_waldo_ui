export function FindCircle({ top, left, radius }) {
  return (
    <div
      style={{
        top: `calc(${top}% - ${radius / 2}vw)`,
        left: `calc(${left}% - ${radius / 2}vw)`,
        width: `${radius}vw`,
        height: `${radius}vw`,
        borderRadius: "50%",
        position: "absolute",
        outline: "5px dashed hotpink",
      }}
      // notice: write in tailwind later
      className={`w-[${radius}vw] h-[${radius}vw] rounded-full absolute outline-dashed outline-purple-700`}
    ></div>
  );
}

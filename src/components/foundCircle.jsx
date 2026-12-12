export function FoundCircle({ positionX, positionY, radius }) {
  return (
    <div
      style={{
        top: `calc(${positionY}% - ${radius / 2}vw)`,
        left: `calc(${positionX}% - ${radius / 2}vw)`,
        width: `${radius}vw`,
        height: `${radius}vw`,
      }}
      className={`rounded-full absolute outline-dashed outline-green-400`}
    ></div>
  );
}

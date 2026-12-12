import { FindCircle } from "./FindCircle";
import { FoundCircle } from "./foundCircle";

export function ImagePlayGround({
  radius,
  coordinate,
  foundedChar,
  handleCoordinate,
  image,
  imgRef,
}) {
  return (
    <div className="relative w-fit h-fit">
      <img
        ref={imgRef}
        onClick={handleCoordinate}
        src={image.url}
        alt={image.name}
      />
      {foundedChar.map((character) => {
        return (
          <FoundCircle
            key={character.id}
            positionX={character.positionX}
            positionY={character.positionY}
            radius={radius}
          />
        );
      })}
      {coordinate && (
        <>
          {" "}
          <FindCircle top={coordinate.y} left={coordinate.x} radius={radius} />
        </>
      )}
    </div>
  );
}

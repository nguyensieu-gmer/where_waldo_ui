export function CharactorList({ list }) {
  return (
    <ul>
      {list.map((item) => {
        return (
          <li key={item.id}>
            <img className="h-30 w-auto" src={item.url} alt={item.name} />
            <p>{item.name}</p>
          </li>
        );
      })}
    </ul>
  );
}

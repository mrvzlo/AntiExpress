import "./stars.css";

export function Stars(count: number) {
  const steps = [0, 1, 2, 3, 4];
  return steps.map((x, i) => <span key={i}>{getStarClass(count - x)}</span>);
}

function getStarClass(value: number) {
  if (value >= 1) return <i className="fa-solid fa-star"></i>;
  if (value >= 0.5)
    return (
      <>
        <i className="fa-solid fa-star-half"></i>
        <i className="fa-regular fa-star-half"></i>
      </>
    );
  return <i className="fa-regular fa-star"></i>;
}

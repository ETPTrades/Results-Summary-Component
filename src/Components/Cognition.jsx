export default function Cognition({ image, name, score, colors }) {
  return (
    <div className="cognition__container" style={colors}>
      <div className="cognition__category-container">
        <img src={image} alt="" />
        <span className="cognition__name">{name}</span>
      </div>
      <div className="cognition__score-container">
        <span className="cognition__score">{score} / 100</span>
      </div>
    </div>
  );
}

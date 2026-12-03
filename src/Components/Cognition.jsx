export default function Cognition({ category, score, icon }) {
  return (
    <div
      className={`cognition__container cognition__container-${category.toLowerCase()}`}
    >
      <div className="cognition__category-container">
        <img src={icon} alt="" />
        <span className="cognition__name">{category}</span>
      </div>
      <div className="cognition__score-container">
        <span className="cognition__score">
          {score} <span className="cognition__total-score">/ 100</span>
        </span>
      </div>
    </div>
  );
}

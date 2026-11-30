export default function Results() {
  return (
    <>
      <div className="results__container">
        <h1>Your Results</h1>
        <div className="results__image">
          <p className="results__score">76</p>
          <p className="results__total-score">of 100</p>
        </div>
        <h2>Great!</h2>
        <p className="results__message">
          You scored higher than 65% of the people who have taken these tests.
        </p>
      </div>
    </>
  );
}

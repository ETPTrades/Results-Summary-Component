import Cognition from "./Cognition.jsx";
import { useState, useEffect } from "react";

export default function Summary() {
  const [data, setData] = useState([]);
  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data.json`)
      .then((response) => {
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setData(data);
      })
      .catch((error) => console.log("Error: ", error));
  }, []);
  return (
    <div className="summary__container">
      <p className="summary__header">Summary</p>
      {data.map((sense) => (
        <Cognition
          key={sense.category}
          category={sense.category}
          score={sense.score}
          icon={sense.icon}
        />
      ))}
      <button>Continue</button>
    </div>
  );
}

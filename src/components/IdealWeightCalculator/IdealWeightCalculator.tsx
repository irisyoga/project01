import { useState } from "react";

export default function IdealWeightCalculator() {
    const [height, setHeight] = useState("170");
    const [weight, setWeight] = useState("");
    function calculateIdealWeight() {
        const heightNum = parseFloat(height);
        const idealWeight = heightNum - 100;
        setWeight(idealWeight.toString());
    }
  return (
    <div>
      <h2>Ideal Weight Calculator</h2>
      {/* Calculator implementation goes here */}
      <p>Height: {height} cm</p>
      <label htmlFor="height">Height:</label>
        <input type="text" name="height" id="height" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="Enter your height in cm" />
        <button type="button" onClick={calculateIdealWeight}>Calculate</button>
      <p>Weight: {weight} kg</p>
    </div>
  );
}
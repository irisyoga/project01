import { useState } from "react";
import Button from "../ui/Button";
import style from "./Counter.module.css";

function Counter() {
  const [count, setCount] = useState<number>(0);

  function handlePlusOne() {
    setCount(count + 1);
  }
  function handleMinusTwo() {
    setCount(count - 2);
  }
  function handleResetCounter() {
    setCount(0);
  }
  function handleRandom() {
    setCount(Math.floor(Math.random() * 11));
  }
  return (
    <section className={style.container}>
      <h2 className={style.heading}>Counter</h2>
      Count: {count}
      <button type="button" onClick={handlePlusOne}>
        +1
      </button>
      <Button onClick={handleMinusTwo}>-2</Button>
      <Button onClick={handleResetCounter}>Reset</Button>
      <Button onClick={handleRandom}>Get random</Button>
      {/* <button onClick={() => setCount((count) => count + 1)}>Drucken + </button>
      </div>
       <div>
        <button onClick={() => setCount((count) => count - 2)}>Drucken - </button>
      </div>
       <div>
        <button onClick={() => setCount(0)}>Clear 0</button>
      </div>
       <div>
        <button onClick={() => setCount(Math.floor(Math.random() * 11))}>Random</button>
      </div> */}
    </section>
  );
}
export default Counter;

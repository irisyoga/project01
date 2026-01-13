

import { useEffect, useState } from "react";
import s from "./SpaceMissionForm.module.css";
import { planetOptions } from "./selectOptions";



export default function SpaceMissionForm() {
  const [name, setName] = useState<string>("");
  const [planet, setPlanet] = useState<string>("Venus");

 

  // useEffect без массива зависимостей
  //при первом рендере
  //при каждом обновлении компонента
  useEffect(()=>{
    console.log("Use effect in Space Mission - no dependencies");
  })

  // useEffect с зависимостями
  //при первом рендере
  //или когда меняется name
  useEffect(() => {
    console.log("Use effect in Space Mission - with dependencies on name");
  }, [name]);

  return (
    <div className={s.container}>
      <h2>Space Mission Form</h2>
      <label htmlFor="astronautName">Name:</label>
      <input
        id="astronautName"
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <select 
        name={planet}
        onChange={(e) => setPlanet(e.target.value)}
        value={planet}
      >
        {/* <option value="Mars">Mars</option>
        <option value="Venus">Venus</option>
        <option value="Jupiter">Jupiter</option>
        <option value="Saturn">Saturn</option> */}
       
       
      
        {planetOptions.map((option) => (
          <option value={option.value}>{option.label}</option>
        ))}
      </select>
       {/*</select> {planetOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select> */}
        

      {name ? (
        <p>
          {name} is heading to {planet}
        </p>
      ) : (
        <p>Please enter your name to begin your mission</p>
      )}
    </div>
  );
}


{/* /* function print(x: string) {
  console.log(x);
}

function printCaps(x: string) {
  console.log(x.toUpperCase());
}

function foo(operation: (x: string) => void, value: string) {
  operation(value);
}

foo(printCaps, "Apple"); */ }
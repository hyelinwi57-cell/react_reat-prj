import React, { useState } from 'react';
import Multiply from './Multiply';

const Calc = () => {

  const [number1, setnumber1] = useState(5);
  const [number2, setnumber2] = useState(3);
  const [count, setCount] = useState(0);

  const handleInputChange = e =>{
    const {name, value} = e.target;

    name === 'number1' ?
        setnumber1(parseInt(value)):
        setnumber2(parseInt(value));
  }
  
  const handleIncrease = () =>{
    setCount(prev=>prev+1);
  }

  return (
    <div>
      <input 
        type="number"
        name ="number1"
        value={number1}
        onChange={handleInputChange}/>

        <input
          type="number"
          name="number2"
          value={number2}
          onChange={handleInputChange}/>

      <Multiply num1= {number1} num2={number2}/>

      <span>{count}</span>
      <button onClick={handleIncrease}>증가</button>
    </div>
  );
};

export default Calc;
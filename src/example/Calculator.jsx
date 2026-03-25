import React, { useState } from 'react';
// 테스트1(계산기- useState)

const Calculator = () => {

  const [num1, setnum1] = useState(0);
  const [num2, setnum2] = useState(0);
  const [result, setResult] = useState(0);

  const handleChangeNum1 = e =>{
    setnum1(e.target.value);
  }
  const handleChangeNum2 = e =>{
    setnum2(e.target.value);
  }
  const calc = (e) =>{
    const type = e.target.name;
  
  const parseNum1 = parseInt(num1);
  const parseNum2 = parseInt(num2);

  switch(type){
    case '+': setResult(parseNum1 + parseNum2);
    break;
    case '-': setResult(parseNum1 - parseNum2);
    break;
    case '*': setResult(parseNum1 * parseNum2);
    break;
    case '/': setResult(parseNum1 / parseNum2);
    break;
    default :
      new Error('에러 발생');
    }
  }

  return (
    <div>
      <h2>계산기</h2>
      <input type="number" value={num1} onChange={handleChangeNum1}/>
      <input type="number" value={num2} onChange={handleChangeNum2}/>
      <div>
        <button name='+' onClick={calc}>더하기</button>
        <button name='-' onClick={calc}>빼기</button>
        <button name='*' onClick={calc}>곱하기</button>
        <button name='/' onClick={calc}>나누기</button>
      </div>
          

          <p>결과: {result}</p>
    </div>
  );
}
export default Calculator;
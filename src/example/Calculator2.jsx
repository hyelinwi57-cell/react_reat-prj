import React, { useState } from 'react';
// 테스트1(계산기- useState)

const Calculator2 = () => {

  const [num, setnum] = useState({
    num1 : 0,
    num2 : 0
  });
  const [result, setResult] = useState(0);
  const handleChangeNum =e =>{
    const {name, value} = e.target;
  
  setnum({
    ...num,
    [name]: value
  });
}
  const calc = (e) =>{
    const type = e.target.name;
  
  const parseNum1 = parseInt(num.num1);
  const parseNum2 = parseInt(num.num2);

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
      <input type="number" value={num.num1} onChange={handleChangeNum} name='num1'/>
      <input type="number" value={num.num2} onChange={handleChangeNum} name='num2'/>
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
export default Calculator2;
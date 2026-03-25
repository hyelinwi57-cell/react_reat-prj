import React, { useMemo } from 'react';

const Multiply = ({num1, num2}) => {
  //1. const cacheValue = useMemo(callback, [dependencies]); 
  // -> useMemo: 내가 필요한 상황에서만 실행
  //2. useMemo(()=> func, [dependencies]);

  const multiplyResult = useMemo(()=>{
    console.log('multiplyResult....');
    return num1 * num2;
  }, [num1, num2]);

  return (
    <div>
      <p>첫 번째 숫자 : {num1}</p>
      <p>두 번째 숫자 : {num2}</p>
      <p>두 숫자의 곱 : {multiplyResult}</p>
    </div>
  );
};

export default Multiply;
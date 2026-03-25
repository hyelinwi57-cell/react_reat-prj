import React, { useState } from 'react';

const Display = ({maxCount}) => {

  const[currentCount, setCurrentCount] = useState(0);
  const handleIncrease =()=>{
    setCurrentCount(prev=> prev + 1);
  }
  const handleDecrease =()=>{
    setCurrentCount(prev=> prev - 1);
  }
  return (
    <div>
      <h2>총 {currentCount}/{maxCount}명</h2>
      <button
      onClick={handleIncrease}
      disabled={currentCount == maxCount}>증가</button>
      <button
      onClick={handleDecrease}
      disabled={currentCount===0}>감소</button>
      {
        currentCount == maxCount && 
        <h3 style={{color:'red'}}>인원이 가득찼습니다.</h3>
      }
      
    </div>
  );
};

export default Display;
import React, { useEffect, useState } from 'react';

const Timer2 = () => {

  const[seconds, setSeconds] = useState(0);
  const[timer, setTimer] = useState(null);

  const start = ()=>{
    const interval = setInterval(()=>{
      setSeconds(prev => prev +1);
    }, 1000);
    setTimer(interval);
  }
  const stop = ()=>{
    clearInterval(timer);
  }
  const reset = ()=>{
    clearInterval(timer);
    setSeconds(0);
  }

  return (
    <div>
      <h2>Timer</h2>
      <div>경과 시간 : {seconds}초</div>
        <button onClick={start}>시작</button>
        <button onClick={stop}>정지</button>
        <button onClick={reset}>초기화</button>
      </div>
  );
};

export default Timer2;
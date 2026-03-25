import React, { useEffect, useState } from 'react';

const Timer = () => {

  const[seconds, setSeconds] = useState(0);
  const[isRunning, setIsRunning] = useState(false);

  useEffect(()=>{
    let intervalId;

    if(isRunning){
      intervalId = setInterval(()=>{
        setSeconds(prev => prev + 1);
      }, 1000);
    }else{
      clearInterval(intervalId);
    }

    return()=>{
      clearInterval(intervalId);
    }

  }, [isRunning]);

  const start = ()=>{
    setIsRunning(true);
  }
  const stop = ()=>{
    setIsRunning(false);
  }
  const reset = ()=>{
    setIsRunning(false);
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

export default Timer;
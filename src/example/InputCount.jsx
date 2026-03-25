import React, { useState } from 'react';

const InputCount = ({setMaxCount}) => {

  const[maxCountInput, setMaxCountInput] = useState('');

  const handleChangeInput = e =>{
    setMaxCountInput(e.target.value);
  }
  const handleSetMaxCount =()=>{
    if(maxCountInput < 1){
      alert('1 이상의 값을 설정하세요');
      return;
    }
    setMaxCount(maxCountInput);
  }

  return (
    <div>
      <h2>최대 인원을 정하시오.</h2>
      <input 
        type="number" 
        onChange={handleChangeInput}
        value={maxCountInput}/>
      <button onClick={handleSetMaxCount}>확인</button>
    </div>
  );
};

export default InputCount;
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Main = () => {

  const nav = useNavigate();

  return (
    <div>
      <h1>Main 페이지입니다</h1>
      <button onClick={()=> nav('view/10')}>view페이지로 이동</button>
      <Link to={'write'}>Write페이지로 이동</Link>
    </div>
  );
};

export default Main;
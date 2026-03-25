import React, { useState } from 'react';

const authInfo = {
  id : 'admin',
  password : '1234'
};

const LoginPage = () => {

  const [user, setUser] = useState({
    id : '',
    password : ''
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const handleChangeUserInfo = e =>{
    const {name, value} = e.target;
    setUser({
      ...user,
      [name] : value
    });
  }
  const handleLogin = () =>{
    if(authInfo.id === user.id &&
      authInfo.password === user.password){
        //로그인
        setIsLoggedIn(true);
      }else{
        //로그인 실패
        alert("유저 정보가 일치하지 않습니다.");
      }
  }
  const handleLogout =()=>{
    setIsLoggedIn(false);
    setUser({
      id : '',
      password : '',
    })
  }

  return (
    <div>
      <h2>로그인 / 로그아웃</h2>

      {
        isLoggedIn ?
        (
          <div>
            <h3>안녕하세요 {user.id}님</h3>
              <button onClick={handleLogout}>로그아웃</button>
          </div>
        ) :
        (
          <div>
        아이디 : <input 
                  type="text" 
                  value={user.id}
                  name="id"
                  onChange={handleChangeUserInfo}/><br/>
        비밀번호 : <input 
                    type="password" 
                    name="password" 
                    onChange={handleChangeUserInfo}/><br/>
        <button onClick={handleLogin}>로그인</button>
      </div>
        )
      }
    </div>
  );
};

export default LoginPage;
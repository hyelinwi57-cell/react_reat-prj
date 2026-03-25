import React from 'react';
import { Outlet, useLocation, useParams } from 'react-router-dom';

const View = () => {

  const {postId} = useParams();
  const po = useParams().postId;
  const location = useLocation();
  //요청 url : http://localhost:3000/view/10?search=postName&q=demo#test
  /**
   * hash     : 주소의 #문자열 뒤 값
   * pathname : 현재 주소 경로
   * search   : ?를 포함한 쿼리스트링
   * state    : 페이지로 이동 시 임의로 넣을 수 있는 상태 값
   * key      :location 객체의 고유 값, 초기 값을 default. 페이지가 변경되면
   *            고유의 값이 생성
   */


  return (
    <div>
      <h1>{postId} {po}View 페이지 입니다</h1>
      <Outlet/>
      <ul>
        <li>hash : {location.hash} </li>
        <li>pathname : {location.pathname} </li>
        <li>search : {location.search} </li>
        <li>state : {location.state} </li>
        <li>key : {location.key} </li>

      </ul>
    </div>
  );
};

export default View;
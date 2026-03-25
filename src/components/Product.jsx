import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { increase, decrease } from '../actions/counterAction';
import { addItem, deleteItem } from '../actions/cartAction';

const Product = () => {
  //store에 접근해서 state 가져오기
  const counter = useSelector(state => state.counter.count);
  const cart = useSelector(state => state.cart);

  // dispatch를 사용하기 위한 준비
  const dispatch = useDispatch();

  const handleIncrease = ()=>{
    dispatch(increase(1));
  }
  const handleDecrease = ()=>{
    dispatch(decrease());
  }
  const handleAddCartItem = ()=>{
    //{id:2, productName : 'bag', price : 3000} 데이터 삽입
    dispatch(addItem({
      id: 2,
      productName: 'bag',
      price: 3000
    }));
  }
  const handleDeleteCartItem = ()=>{
    //id가 2인 아이템 삭제
    dispatch(deleteItem(2));
  }
  return (
    <div>
      <h1>Hello Redux</h1>
      <p>{counter}</p>
      <button onClick={handleIncrease}>+</button>
      <button onClick={handleDecrease}>-</button>

      {
        cart.map(item =>{
          return <p key ={item.id}>{item.productName}</p>
        })
      }

      <button onClick={handleAddCartItem}>아이템 추가</button>
      <button onClick={handleDeleteCartItem}>아이템 삭제</button>

    </div>
  );
};

export default Product;
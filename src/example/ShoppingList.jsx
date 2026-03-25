import React, { useState } from 'react';

const ShoppingList = () => {
  const [item, setItem] =useState([]);
  const [itemName, setItemName] = useState('');
  const [quantity, setQuantity] = useState('');

  const handleChangeItemName = e =>{
    setItemName(e.target.value);
  }
  const handleChangeQuantity = e =>{
    setQuantity(e.target.value);
  }
  const addItem = () =>{

  const newItem = {
    id : new Date().getTime(),
    itemName : itemName,
    quantity : quantity
  };

  setItem([
    ...item,
    newItem
  ]);
  setItemName('');
  setQuantity('');
}
const deleteItem = (id) =>{
  const tmp = item.filter(i => i.id !== id);
  setItem(tmp);
  }
  const handleChangeQuantityOfItem = (id, savedQuantity)=>{
    //바꿀 id,  수량을 받아서 
    //item(상태)의 내부 객체 중 찾아서 변경
    //각 인덱스 안의 요소(객체)를 돌면서
    //해당 id이면 변경하고, 그렇지 않으면 그냥 지나가고
    const newItems = item.map(i =>{
      if(i.id === id){
        return{...i, quantity : savedQuantity};
      }
      return i;
    });

    setItem(newItems);
  }
  return (
    <div>
      <h2>간단한 쇼핑 목록</h2>
      <input
            type="text"
            placeholder='상품 이름'
            name='itemName'
            value={itemName}
            onChange={handleChangeItemName} />
      <input
            type="number"
            placeholder='수량' 
            name='quantity'
            value={quantity}
            onChange={handleChangeQuantity}/>
            <button onClick={addItem}>추가</button>
            <ul>
              {
                item.map(i =>{
                  return(
                    <li key={i.id}>
                        {i.itemName} -
                        <input
                          type="number"
                          value={i.quantity}
                          onChange={(e)=>handleChangeQuantityOfItem(i.id, e.target.value)}/>
                        <button onClick={()=>deleteItem(i.id)}>삭제</button>
                      </li>
                    )
                })
              }  
            </ul>
    </div>
  );
};

export default ShoppingList;
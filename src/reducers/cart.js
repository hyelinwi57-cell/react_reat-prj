import { ADD_ITEM, DELETE_ITEM } from "../actions/type";

//초기 상태 값 설정( 다른 곳에서 상택를 생성하고 부여할 수 없다. )
const initialState = [
  {id:1, productName:'hat', price:2000}
];


const counter = (state=initialState, action)=>{
  switch(action.type){
    case ADD_ITEM :
      return [...state, action.payload];
    case DELETE_ITEM :
      return state.filter(item => item.id !== action.payload);
    default :
     return state;
  }
}

export default counter;
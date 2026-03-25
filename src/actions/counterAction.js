import { INCREASE, DECREASE } from "./type";

function increase(num){
  return{
    type : INCREASE,
    payload : num
  }
}

function decrease(){
  return{
    type : DECREASE
  }
}

export{increase, decrease};
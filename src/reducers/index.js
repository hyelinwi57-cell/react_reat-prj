//자동 import를 하다보면 require로 객체를 가져오게 될 수도 있는데,
//직접 해주도록 하자.
//ex) const {combineReducers}=require("redux");
import{combineReducers} from "redux";
import counter from "./counter";
import cart from "./cart";

//여러 reducer를 사용하는 경우 reducer를 하나로 묶어주는 메소드
const rootReducer = combineReducers({
  counter,
  cart
});

export default rootReducer;
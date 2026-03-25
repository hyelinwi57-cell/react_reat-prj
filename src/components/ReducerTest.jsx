import React, { useReducer } from "react";

function init(initialState){//모듈화 해서 전달받아서 사용(필수는 아님)
	return{count : 0};
}
function reducer(state, action) {
	switch(action.type){
		case 'INCREASE':
			return {count : state.count + action.payload};
		case 'DECREASE':
			return {count : state.count - action.payload};
		case 'RESET':
			return init(action.payload);
			default :
			throw new Error('unsupported action type :', action.type)
	}

}
const ReducerTest = ({initialState}) => {
	const [state, dispatch] = useReducer(reducer, initialState, init);
	return (
		<div>
			<p>count : {state.count}</p>
			<button
				onClick={()=> dispatch({type : 'INCREASE', payload : 1})}>증가</button>
				<button
				onClick={()=> dispatch({type : 'DECREASE', payload : 1})}>감소</button>
				<button
				onClick={()=> dispatch({type : 'RESET', payload : 0})}>리셋</button>
		</div>
	);
};

export default ReducerTest;

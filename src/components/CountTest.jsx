import React, { useEffect, useState } from "react";

const CountTest = () => {
	// 1. 버튼을 클릭하여 2개의 state 값을 증가시키는 기능
	// 2. count 값이 3 이상이면 number의 값이 증가되지 않게 작성
	const [number, setNumber] = useState(0);
	const [count, setCount] = useState(0);

	let increase = () => {
		setCount((prev) => prev + 1);
	};

	useEffect(() => {
		if (count <= 3 && count !== 0) setNumber((prev) => prev + 1);
	}, [count]);

	return (
		<div>
			<div>number : {number}</div>
			<div>count : {count}</div>
			<button onClick={increase}>Click!</button>
		</div>
	);
};

export default CountTest;

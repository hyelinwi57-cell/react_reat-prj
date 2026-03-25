import React, { useEffect, useState } from "react";

const Counter = (props) => {
	const [count, setCount] = useState(0);

	// useEffect(콜백, 참조배열);
	useEffect(() => {
		console.log("렌더링 완료");
		document.title = `${count}번 클릭`;
		return () => {
			console.log("cleanup");
			// 일반 로그 출력을 하거나,
			// 특정 함수를 실행 시킬 수 있다.
			// ex) 접속 해제, 로그아웃 등
		};
	});
	return (
		<div>
			<p>{count}번 클릭</p>
			<button
				onClick={() => {
					setCount((prev) => prev + 1);
				}}
			>
				Click!!
			</button>
		</div>
	);
};

export default Counter;

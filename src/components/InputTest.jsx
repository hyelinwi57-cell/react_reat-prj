import React, { useState } from "react";

const InputTest = (props) => {
	const [text, setText] = useState("");

	const changeText = (e) => {
		setText(e.target.value);
	};

	const reset = () => {
		setText("");
	};

	return (
		<div>
			<input type="text" onChange={changeText} value={text} />
			<button onClick={reset}>초기화</button>
			<div>
				<b>값:{text}</b>
			</div>
		</div>
	);
};

export default InputTest;

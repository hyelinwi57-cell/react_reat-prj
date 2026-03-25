import React, { useState } from "react";

const FormTest = (props) => {
	const [user, setUser] = useState({
		name: "",
		age: "",
		email: "",
		gender: "남자", // 초기 값
		addr: "강남", // 초기 값
		// 초기 값을 부여하지 않고, 상태 값도 변경되지 않으면,
		// 빈 값으로 데이터가 전송된다.
	});

	const inputChange = (e) => {
		// 입력 요소를 판단해야 함
		const { name, value } = e.target;
		setUser({ ...user, [name]: value });
	};

	const submitHandler = (e) => {
		e.preventDefault();
	};

	return (
		<div>
			<form action="#" onSubmit={submitHandler}>
				<label>이름</label>
				<input
					type="text"
					onChange={inputChange}
					value={user.name}
					name="name"
				/>
				<br />
				<label>나이</label>
				<input type="text" onChange={inputChange} value={user.age} name="age" />
				<br />
				<label>이메일</label>
				<input
					type="text"
					onChange={inputChange}
					value={user.email}
					name="email"
				/>
				<br />
				<label>성별</label>
				<input
					type="radio"
					onChange={inputChange}
					name="gender"
					value="남자"
					defaultChecked
				/>
				남
				<input type="radio" onChange={inputChange} name="gender" value="여자" />
				여
				<br />
				<label>주소</label>
				<select onChange={inputChange} name="addr">
					<option value="강남">강남</option>
					<option value="강서">강서</option>
					<option value="강동">강동</option>
					<option value="강북">강북</option>
				</select>
				<br />
				<input type="submit" value={"Click!!"} />
			</form>
		</div>
	);
};

export default FormTest;

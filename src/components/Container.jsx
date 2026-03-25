import React from "react";
import "../css/Container.css";

const TestUserList = (props) => {
	return <div>{props.children}</div>;
};

const TestUser = (props) => {
	const { name, age } = props;
	return (
		<p>
			이름 : {name}, 나이: {age}
		</p>
	);
};

const Container = () => {
	const users = [
		{ name: "kim", age: 10 },
		{ name: "lee", age: 20 },
		{ name: "park", age: 30 },
	];

	// const userlist = users.map((user, index) => {
	// 	return <TestUser key={index} name={user.name} age={user.age} />;
	// });
	const userlist = users
		.filter((user) => user.age <= 20)
		.map((user, index) => {
			return <TestUser key={index} name={user.name} age={user.age} />;
		});

	return (
		<div>
			<TestUserList>{userlist}</TestUserList>
		</div>
	);
};

export default Container;

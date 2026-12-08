import React from 'react';
import type { User } from '../models/User';
import List from '../components/ui/List';
function UserList() {
	console.log('UserList rendered with items:');

	const [users, setUsers] = React.useState<User[]>([
		{
			id: 1,
			name: 'John Doe',
			email: 'john.doe@example.com',
			createdAt: new Date(),
			updatedAt: new Date(),
		},
		{
			id: 2,
			name: 'Jane Smith',
			email: 'jane.smith@example.com',
			createdAt: new Date(),
			updatedAt: new Date(),
		},
		{
			id: 3,
			name: 'Bob Johnson',
			email: 'bob.johnson@example.com',
			createdAt: new Date(),
			updatedAt: new Date(),
		},
	]);

	const addItem = () => {
		const newUser: User = {
			id: users.length + 1,
			name: `New User ${users.length + 1}`,
			email: `new.user${users.length + 1}@example.com`,
			createdAt: new Date(),
			updatedAt: new Date(),
		};

		users.push(newUser); // diziye eleman ekledik.
		// setUsers(users); // state güncelle. referans güncellemedik
		setUsers([...users]); // state güncelle. referans güncellediğimiz için react render ediyor.
	};

	const onItemRenderer = (user: User) => {
		return `${user.name} - ${user.email}`;
	};

	return (
		<div>
			<h1>User Component</h1>
			<p>This is the user component.</p>

			<div>
				{/* {users.map((user, index) => {
					// return (
					// 	<div
					// 		style={{
					// 			marginBottom: '10px',
					// 			border: '1px solid #ccc',
					// 			padding: '10px',
					// 			backgroundColor: '#f9f9f9',
					// 		}}
					// 		key={index}
					// 	>
					// 		{user.name} - {user.email}
					// 	</div>
					// );
					return (
						<ListItem key={index} itemText={`${user.name} - ${user.email}`} />
					);
				})} */}
				<List
					items={users}
					itemRenderer={onItemRenderer}
					// itemRenderer={(user) => `${user.name} - ${user.email}`}
				/>
			</div>
			<div>
				<button onClick={addItem}>Add User</button>
			</div>
		</div>
	);
}

export default UserList;

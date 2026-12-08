import type { Todo } from '../../models/Todo';
import { getTodos } from '../../client/todo.client';
import List from '../../components/ui/List';
import React from 'react';

function TodoList() {
	// veri çekme işlemlerinde 3 farklı durum var
	// veriler asenkton olarak api endpointlerden yüklendikleri için
	// loading, error ve data durumlarını yönetmemiz gerekir.

	const [data, setData] = React.useState<Todo[]>([]);
	const [loading, setLoading] = React.useState<boolean>(true);
	const [error, setError] = React.useState<string | null>(null);

	console.log('TodoList rendering');

	React.useEffect(() => {
		console.log('TodoList useEffect called');

		// ilk versiyon ->

		// sayfa ilk açıldığında veri çekme işlemleri useEffect hook içinde yapılır.
		// Page Onload gibi düşünebiliriz.
		// fetch('https://jsonplaceholder.typicode.com/todos')
		// 	.then((response) => response.json())
		// 	.then((data) => {
		// 		console.log('Fetched data:', data); // Log the fetched data
		// 		// throw new Error('Simulated error'); // Simulate an error for testing
		// 		setData(data);
		// 		setLoading(false);
		// 	})
		// 	.catch((error) => {
		// 		setError(error.message);
		// 		setLoading(false);
		// 	});

		// 2.versiyon servisleştimek ->
		getTodos()
			.then((data) => {
				//console.log('Fetched data:', data); // Log the fetched data
				setData(data);
				setLoading(false);
				// setTimeout(() => {
				// 	setLoading(false);
				// }, 1000); // Simulate a delay of 1 second before setting loading to false
			})
			.catch((error) => {
				setError(error.message);
				setLoading(false);
			});
	}, []); // [] component domdan çıkana kadar bir daha useEffect çalışmaz. componentDidMount gibi düşünebiliriz.

	// Değişen statelerin güncel halini takip etmek istediğimizi düşünelim tek yöntem useEffect [] dişzisi

	React.useEffect(() => {
		console.log('TodoList state changed:', { data, loading, error });
	}, [data, loading, error]); // data, loading ve error değiştiğinde useEffect çalışır.

	if (loading) {
		return (
			<div>
				Loading...{' '}
				<button
					onClick={() => {
						setLoading(!loading);
						console.log('errorState', error);
					}}
				>
					Loading Toogle
				</button>
			</div>
		);
	}

	if (error) {
		return <div>Error: {error}</div>;
	}

	// verinin çekildiği anı temsil eder
	return (
		<div>
			<h1>Todo List</h1>
			<List
				path="/todos"
				items={data}
				itemRenderer={(todo) =>
					`${todo.title} - ${todo.completed ? 'Completed' : 'Not Completed'}`
				}
			/>
			<button
				onClick={() => {
					setLoading(!loading);
					console.log('errorState', error);
				}}
			>
				Loading Toogle
			</button>
			<button
				onClick={() => {
					setError('Kastlı Hata');
					console.log('errorState', error);
				}}
			>
				Hata Ver
			</button>
		</div>
	);
}

export default TodoList;

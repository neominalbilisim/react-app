import type { Todo } from '../models/Todo';

export function getTodos(): Promise<Todo[]> {
	return fetch('https://jsonplaceholder.typicode.com/todos')
		.then((response) => response.json())
		.then((data) => {
			//console.log('Fetched data:', data);
			return data;
		})
		.catch((error) => {
			//console.error('Error fetching todos:', error);
			throw error;
		});
}

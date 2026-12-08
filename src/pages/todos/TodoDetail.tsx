import { useParams } from 'react-router';
import useFetch from '../../hooks/useFetch';
import type { Todo } from '../../models/Todo';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

function TodoDetail() {
	const params = useParams<{ id: string }>();

	console.log('id', params.id);

	const { data, loading, error } = useFetch<Todo>(`/todos/${params.id}`);
	const todo = data as Todo;

	if (loading) return <>... loading</>;

	if (error) return <>{error}</>;

	return (
		<>
			<Box sx={{ padding: '5px' }}>
				<span>
					<b>Title:</b>{' '}
				</span>{' '}
				<Typography> {todo.title}</Typography>
			</Box>
		</>
	);
}

export default TodoDetail;

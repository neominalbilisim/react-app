import { useParams } from 'react-router';
import type { Comment } from '../../models/Comment';
import useFetch from '../../hooks/useFetch';

function PostComments() {
	const params = useParams<{ id: string }>();

	const { data, loading, error } = useFetch<Comment[]>(
		`/comments?postId=${params.id}`,
	);
	const comments = data as Comment[];

	if (loading) return <>... loading</>;

	if (error) return <>{error}</>;

	return (
		<>
			{comments.map((item, index) => {
				return <div key={index}>{item.body}</div>;
			})}
		</>
	);
}

export default PostComments;

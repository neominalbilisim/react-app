import { Link, Outlet, useParams } from 'react-router';
import useFetch from '../../hooks/useFetch';
import type { Post } from '../../models/Post';

function PostDetail() {
	const params = useParams<{ id: string }>();

	console.log('id', params.id);

	const { data, loading, error } = useFetch<Post>(`/posts/${params.id}`);
	const post = data as Post;

	if (loading) return <>... loading</>;

	if (error) return <>{error}</>;

	return (
		<>
			{post.title}
			<br></br>
			<Link to={`comments`}> Post Comments </Link>

			<div>
				{/* alt path */}
				<Outlet />
			</div>
		</>
	);
}

export default PostDetail;

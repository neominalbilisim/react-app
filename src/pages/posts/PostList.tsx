import List from '../../components/ui/List';
import useFetch from '../../hooks/useFetch';
import type { Post } from '../../models/Post';

function PostList() {
	// const [endpoint, setEndpoint] = useState('/posts');
	const { data, loading, error } = useFetch<Post>('/posts');

	if (loading) return <div>Loading...</div>;

	if (error) return <div>Error: {error}</div>;

	// const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
	// 	const inputValue = event.target.value;
	// 	console.log('Input value:', inputValue);
	// 	setEndpoint(inputValue);
	// };

	return (
		<div>
			<h1>Post List</h1>
			{/* <input onChange={onInputChange} placeholder="Type Endpoints..." /> */}
			<List
				path="/posts"
				items={data as Post[]}
				itemRenderer={(item) => `${item?.title}`}
			/>
		</div>
	);
}

export default PostList;

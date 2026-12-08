import useFetch from '../hooks/useFetch';
import type { Post } from '../models/Post';

import List from './ui/List';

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
			<List items={data as Post[]} itemRenderer={(item) => `${item?.title}`} />
		</div>
	);
}

export default PostList;

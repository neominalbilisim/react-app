import { Link } from 'react-router';

// path -> users
// id: 1
// users/1
function ListItem(props: { itemText: string; id?: string; path?: string }) {
	// console.log('List Item rendered with text:', props.itemText);

	console.log('ListItem rendering', props);

	return (
		<div
			style={{
				marginBottom: '10px',
				border: '1px solid #ccc',
				padding: '10px',
				backgroundColor: '#f9f9f9',
				color: 'AccentColor',
			}}
		>
			{props.path && props.id ? (
				<Link
					to={`${props.path}/${props.id}`}
					style={{ textDecoration: 'none', color: 'inherit' }}
				>
					{props.itemText}
				</Link>
			) : (
				<span>{props.itemText}</span>
			)}
		</div>
	);
}

export default ListItem;

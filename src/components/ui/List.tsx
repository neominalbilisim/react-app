import ListItem from './ListItem';

function List<T extends { id: number | string }>(props: {
	items: T[];
	path?: string;
	itemRenderer?: (item: T) => string;
}) {
	// console.log('List component rendered with items:', props.items);

	return (
		<div>
			{props.items.map((item, index) => (
				<ListItem
					path={props.path}
					id={String(item.id)} // ListItem expects a string id
					key={index}
					itemText={
						props.itemRenderer
							? props.itemRenderer(item)
							: 'Ekrana Render edilecek değer yok'
					}
				/>
			))}
		</div>
	);
}

export default List;

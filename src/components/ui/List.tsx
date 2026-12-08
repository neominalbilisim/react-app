import ListItem from './ListItem';

function List<T>(props: { items: T[]; itemRenderer?: (item: T) => string }) {
	// console.log('List component rendered with items:', props.items);

	return (
		<div>
			<h1>List</h1>
			{props.items.map((item, index) => (
				<ListItem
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

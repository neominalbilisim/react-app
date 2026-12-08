function ListItem(props: { itemText: string }) {
	// console.log('List Item rendered with text:', props.itemText);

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
			{props.itemText}
		</div>
	);
}

export default ListItem;

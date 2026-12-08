import { useLayoutEffect } from 'react';
import { Outlet } from 'react-router';

function AdminLayout() {
	// eğer sayfa ilk açılışında bir tasarım seçimi varsa layoutEffect kullanın.
	// useEffect(() => {
	// 	setTimeout(() => {
	// 		document.body.style.backgroundColor = 'yellow';
	// 		document.body.style.color = 'gray';
	// 	}, 1000);
	// 	console.log('useEffect');
	// }, []);

	useLayoutEffect(() => {
		console.log('useLayoutEffect');
		document.body.style.backgroundColor = 'red';
		document.body.style.color = 'white';
	}, []);

	return (
		<div>
			<h1>Admin Layout</h1>
			{/* Add your admin layout content here */}
			<Outlet />
		</div>
	);
}

export default AdminLayout;

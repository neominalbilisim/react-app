import { Outlet } from 'react-router';

function AdminLayout() {
	return (
		<div>
			<h1>Admin Layout</h1>
			{/* Add your admin layout content here */}
			<Outlet />
		</div>
	);
}

export default AdminLayout;

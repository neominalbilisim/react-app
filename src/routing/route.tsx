import { createBrowserRouter } from 'react-router';
import Layout from '../components/Layout';
import AdminLayout from '../components/AdminLayout';
import UserList from '../pages/UserList';
import MaterialDemo from '../pages/MaterialDemo';
import TodoList from '../pages/todos/TodoList';
import TodoDetail from '../pages/todos/TodoDetail';
import PostList from '../pages/posts/PostList';
import PostDetail from '../pages/posts/PostDetail';
import PostComments from '../pages/posts/PostComments';
import MemoisationPage from '../memoisation/MemoisationPage';
import UseRefDemo from '../pages/UseRefDemo';
import ContextDemo from '../pages/context/ContextDemo';

// layout component altında diğer linkleri children olarak bağladığımız için artık diğer componentlerin ana tasarımı Layout component oldu.

export const router = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{
				path: '/users',
				element: <UserList />,
			},
			{
				path: '/todos',
				element: <TodoList />,
			},
			{
				path: '/todos/:id', // Dinamik route parametresi
				element: <TodoDetail />,
			},
			{
				path: '/posts',
				element: <PostList />,
			},
			{
				path: '/posts/:id',
				element: <PostDetail />,
				children: [{ path: 'comments', element: <PostComments /> }],
			},
			{
				path: '/material-demo',
				element: <MaterialDemo />,
			},
			{
				path: '/memoisation',
				element: <MemoisationPage />,
			},
			{
				path: '/useref-demo',
				element: <UseRefDemo />,
			},
			{
				path: '/context',
				element: <ContextDemo />,
			},
		],
	},
	{
		path: '/admin',
		element: <AdminLayout />,
		children: [{ path: 'profile', element: <div>Admin Profile</div> }],
	},
	{
		path: '*', // Eşleşen bir sayfa bulunmadığında gösterilecek 404 sayfası
		element: <div>404 - Not Found</div>,
	},
]);

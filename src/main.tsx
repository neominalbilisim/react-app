import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import UserList from './components/UserList';
import TodoList from './components/TodoList';
import PostList from './components/PostList';
import MyBox from './components/ui/MyBox';
import MaterialDemo from './components/MaterialDemo';

createRoot(document.getElementById('root')!).render(
	<>
		{/* <UserList /> */}
		{/* <TodoList /> */}
		<MaterialDemo />
	</>,
);

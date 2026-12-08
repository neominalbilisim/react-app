import { Link, Outlet } from 'react-router';

// Link -> React uygulamalarında tarayıcı üzerinde sayfaya giderken sayfalanın reload olmaması gerekir, yoksa state bilgilerimiz sıfırlanır. Bu sebeple a href yerine Link componentten yararlanıyoruz. Link componenti href yerine to propunu kullanır. to propuna gitmek istediğimiz sayfanın pathini veriyoruz.

function Layout() {
	return (
		<div>
			<h1>Header</h1>
			<nav>
				<a href="https://react.dev/" target="_blank" rel="noopener noreferrer">
					React Dev
				</a>{' '}
				<Link to="/">Home</Link> <Link to="/users">Users</Link>{' '}
				<Link to="/todos">Todos</Link> <Link to="/posts">Posts</Link>{' '}
				<Link to="/material-demo">Material Demo</Link>{' '}
				<Link to="/memoisation">Memosiation Demo</Link>{' '}
				<Link to="/useref-demo">useRef Demo</Link>{' '}
				<Link to="/context">Context Demo</Link>
			</nav>
			<main>
				<Outlet />
			</main>
			<footer>Footer</footer>
		</div>
	);
}

export default Layout;

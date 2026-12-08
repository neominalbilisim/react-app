import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import './index.css';
import { router } from './routing/route';
import IbanContextProvider from './contexts/IbanContext';

// Not: Providerları uygulamanın en dışına sararsak içindeki tüm componentler birbirleri veri paylaşımı yapabilir.
// ama  amaç bir kaç componentin bibirleri ile veri paylaşımı ise aşağıdaki örnek gibi herhangi bir sayfada kullanabiliriz
// <TabProvider>
//  <Tab1 />
//  <Tab2 />
//  <Tab3 />
// <TabProvider />

createRoot(document.getElementById('root')!).render(
	<>
		<IbanContextProvider>
			<RouterProvider router={router} />
		</IbanContextProvider>
	</>,
);

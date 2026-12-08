// Sorun: Eğer page componente page componentten çağırılan componentlerin propslarında bir değişim olmadısya fakat page componentteki bir state değişiminden dolayı child componentin re-render olmamasını nasıl sağlarız.

import React, { useState } from 'react';

// Memoisation Memoization gereksiz render durumunu ortadan kaldırmak için yapılan bir optimizasyon tekniği

type ChildProps = {
	value: string;
	data: { id: number; title: string };
	onItemSelect(): void;
};

function ChildComponent(props: ChildProps) {
	console.log('...rendering Child');

	return (
		<>
			<p>Value: {props.value}</p>
			<p>
				Data: {props.data.id} - {props.data.title}
			</p>
			<button onClick={() => props.onItemSelect()}>Item Select</button>
		</>
	);
}

// 1. adım child componenti react.memo ile memoize ederiz

const MemoisatedChild = React.memo(ChildComponent);

function MemoisationPage() {
	const [count, setCount] = useState(0);

	console.log('..rendering MemoisationPage');

	// 2. sorun child componente gönderilen referans verilen function propslar her bir renderda yep yeni bir referansa sahip olduğu için ve virtual dom diff algoritması referans değişiklişğine göre tetiklendiği için memoisation bozuluyor. Peki nasıl çözeriz useCallback hook ile.
	const onChildItemSelect = React.useCallback(() => {
		console.log('item select');
	}, []); // [] ile componenten domadan çıkana kadar aynı referans ile kal.

	// eğer bir değer array veya object ise referans type'tır bu durumda bununda her render için memoize edilmesi gerekir.
	// const filteredData = React.useMemo(() => {

	//     console.log('...working')

	// 	const _data = [
	// 		{ id: 1, title: 'Denem1' },
	// 		{ id: 2, title: 'Deneme2' },
	// 	];

	// 	if (count % 2 == 0) return _data.find((x) => x.id == 1);
	// 	else return _data.find((x) => x.id == 2);
	// }, [count]); // component domda kaldığı sürece tek bir kopya yap.

	const filteredData = React.useMemo(() => {
		console.log('...working');

		const _data = [
			{ id: 1, title: 'Denem1' },
			{ id: 2, title: 'Deneme2' },
		];

		if (count % 2 == 0) return _data.find((x) => x.id == 1);
		else return _data.find((x) => x.id == 2);
	}, []); // component domda kaldığı sürece tek bir kopya yap.

	console.log('filteredData', filteredData);

	return (
		<>
			<button onClick={() => setCount(count + 1)}>(+)</button>
			<hr />

			{filteredData && (
				<MemoisatedChild
					value={'value1'}
					data={{ ...filteredData }}
					onItemSelect={onChildItemSelect}
				/>
			)}
		</>
	);
}

export default MemoisationPage;

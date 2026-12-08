/* eslint-disable react-hooks/refs */
import { useEffect, useRef, useState } from 'react';

// Render sayısını ekrana yazan custom hook.
// Sayacı useState ile tutsaydık her artışta yeniden render olur ve sonsuz döngüye girerdik.
// useRef değeri renderlar arasında korur ama değişmesi render tetiklemez.
function useRenderCounter() {
	const renderCount = useRef(0);
	const labelRef = useRef<HTMLElement>(null);

	// dependency array yok -> her renderdan sonra çalışır
	useEffect(() => {
		renderCount.current += 1;
		if (labelRef.current) {
			labelRef.current.textContent = String(renderCount.current);
		}
	});

	return labelRef;
}

// 1. useState (Controlled Input): her tuş vuruşunda state değişir, component re-render olur.
function StateInput() {
	const [value, setValue] = useState('');
	const renderLabel = useRenderCounter();

	console.log('...rendering StateInput');

	return (
		<section>
			<h2>useState (Controlled Input)</h2>
			<input
				value={value}
				onChange={(e) => setValue(e.target.value)}
				placeholder="Bir şeyler yazın"
			/>
			<p>Anlık değer: {value}</p>
			<p>
				Render sayısı: <strong ref={renderLabel} />
			</p>
		</section>
	);
}

// 2. useRef (Uncontrolled Input): değeri DOM tutar, yazarken re-render olmaz.
// 			// eslint-disable-next-line react-hooks/refs
function RefInput() {
	const inputRef = useRef<HTMLInputElement>(null);
	const [submittedValue, setSubmittedValue] = useState('');
	const renderLabel = useRenderCounter();

	const counter = useRef(0); // ref ile olan değişkenler component domdan çıkana kadar değeri state değişse dahi korur. Bu sebeple memoisation başka bir tanımdır.

	// ref
	//let _counter = 0;

	console.log('...rendering RefInput');

	// değere sadece ihtiyaç duyduğumuz anda ref üzerinden erişiyoruz.
	const onSubmit = () => {
		if (inputRef.current) {
			inputRef.current.style.backgroundColor = 'yellow';
		}

		setSubmittedValue(inputRef.current?.value ?? '');
	};

	return (
		<section>
			<h2>useRef (Uncontrolled Input)</h2>
			<input
				ref={inputRef}
				onChange={() => {
					console.log('ref değeri:', inputRef.current?.value);
					if (counter) {
						counter.current += 1;
						// _counter += 1;
						// console.log('c', _counter);
					}
				}}
				placeholder="Bir şeyler yazın"
			/>{' '}
			<button onClick={onSubmit}>Değeri Göster</button>
			<p>Gönderilen değer: {submittedValue}</p>
			<p>
				Render sayısı: <strong ref={renderLabel} />
			</p>
			{counter && <span>Sayaç: {counter.current}</span>}
		</section>
	);
}

function UseRefDemo() {
	return (
		<>
			<StateInput />
			<hr />
			<RefInput />
		</>
	);
}

export default UseRefDemo;

import { useContext, useState } from 'react';
import { IbanContext, type IBANContextType } from '../../contexts/IbanContext';

function ContextDemo() {
	return (
		<>
			<ComponentA />
			<hr></hr>
			<ComponentB />
		</>
	);
}

// Not: React state dışında value ste etmeyin.
// defaultValue -> eğer default ilk açılış değeri sabit ise hata alırız.

export default ContextDemo;

// Iban kopyalamadan sorumlu olsun
function ComponentA() {
	const { copy } = useContext(IbanContext) as IBANContextType;
	const [input, setInput] = useState('');

	return (
		<>
			<input
				onChange={(e) => setInput(e.target.value)}
				type="text"
				value={input}
				defaultValue=""
			/>
			<button
				onClick={() => {
					copy(input);
				}}
			>
				Kopyala
			</button>
		</>
	);
}

// Buda kopyalanan iban contexten okusun
function ComponentB() {
	const { iban } = useContext(IbanContext) as IBANContextType;
	return <>Kopyalanan Iban: {iban.value}</>;
}

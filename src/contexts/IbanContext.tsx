import React, { createContext, useState } from 'react';

export interface IBAN {
	value: string;
}

export interface IBANContextType {
	iban: IBAN;
	copy(value: string): void;
	clear(): void;
}

// provider üzerinden değerlere compponentten erişim yaptığımı useContext hook ile erişim yaptığımız verinin tutuluğu nesne
// eslint-disable-next-line react-refresh/only-export-components
export const IbanContext = createContext<IBANContextType | null>(null);

// Component'lerin bu context içindeki bilgileri paylaşabilmesi için bir ContextProvider ->
// Context Sağlayıcısı
// state değişim işinden sorumlu provider nesnesi

export const IbanContextProvider = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const [state, setState] = useState<IBAN>({ value: '' }); // IbanContext giip güncel state okuyacağız

	const copy = (value: string) => {
		// IbanContext üzerinden state güncelleyeceğiz
		setState({ value: value });
	};

	const clear = () => {
		setState({ value: '' });
	};

	const values = {
		iban: state,
		copy,
		clear,
	};

	return <IbanContext.Provider value={values}>{children}</IbanContext.Provider>;
};

export default IbanContextProvider;

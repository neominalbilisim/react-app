// amacı asenkron veri kaynağından veri çekip
// loading,error,data statelerini kendi içinde yönetmek

import React from 'react';

const baseUrl: string = 'https://jsonplaceholder.typicode.com';

// Asenkron veri çekme işlemlerini generic olarak yönettiğimiz özel fonkisyon.

function useFetch<T>(endpoint: string): {
	data: T[] | T;
	loading: boolean;
	error: string | null;
} {
	const [data, setData] = React.useState<T[] | T>([]);
	const [loading, setLoading] = React.useState<boolean>(true);
	const [error, setError] = React.useState<string | null>(null);

	React.useEffect(() => {
		fetch(`${baseUrl}/${endpoint}`)
			.then((response) => response.json())
			.then((data) => {
				setData(data);
				setLoading(false);
			})
			.catch((error) => {
				setError(error.message);
				setLoading(false);
			});
	}, [endpoint]); // endpoint değişimine göre yeniden tetiklenir. endpoint değişirse useEffect tekrar çalışır.

	return { data, loading, error };
}

export default useFetch;

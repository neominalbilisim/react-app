import React from 'react';
import Box from '@mui/material/Box';

// MyBox burada wrapper olarak kullanılıyor. Box componenti MUI kütüphanesinden geliyor ve stil vermek için kullanılıyor. MyBox componenti ise Box componentini sarmalıyor ve içerisine children propunu alıyor. Ayrıca styleCss ve count proplarını da alıyor. styleCss propunu Box componentine geçiriyor ve count propunu ekrana yazdırıyor.

function MyBox(props: {
	children: React.ReactNode;
	styleCss?: React.CSSProperties;
	count?: number;
}) {
	return (
		<Box sx={{ ...props.styleCss }}>
			<div>Sayaç: {props.count}</div>
			{props.children}
		</Box>
	);
}

export default MyBox;

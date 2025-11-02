import React, { useState } from "react";
import "../App.css";

export default function Tips() {
	const tips = [
		"Ta bra bilder på dina föremål, det underlättar för en rättvis bedömning",
		"Skriv gärna lite om föremålens historia, det gör de levande",
		"Packa dina föremål försiktigt och gärna separat om de är ömtåliga",
		"Har du många föremål att sälja? Hör gärna av dig till oss för hämtning",
	];
	const [index, setIndex] = useState(0);

	return (
		<div className="tips-container">
			<p className="tips-text">{tips[index]}</p>
			<button
				onClick={() => setIndex((index + 1) % tips.length)}
				className="tips-btn"
			>
				Nästa tips
			</button>
		</div>
	);
}
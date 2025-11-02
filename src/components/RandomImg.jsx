
import { useMemo } from "react";

const phoneData = [
	{ img: "/lib/telefoner.png", text: "Kvalitetsföremål från alla tider" },
	{ img: "/lib/phones2.png", text: "Hantverk av evig klass" },
	{ img: "/lib/phones3.png", text: "Perfektion som aldrig bleknar" }
];

export default function RandomImg() {
	const item = useMemo(() => {
		const i = Math.floor(Math.random() * phoneData.length);
		return phoneData[i];
	}, []);

	return (
		<div className="phones">
			<img
				id="phoneImage"
				src={item.img}
				className="telefonbild"
				alt={item.text}
			/>
			<div className="phone-text">
				<h2 id="phoneText">“{item.text}”</h2>
			</div>
		</div>
	);
}
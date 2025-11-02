import { useRef } from "react";

export default function Hover(props) {
	const ref = useRef(null);
	const onEnter = () => ref.current?.play().catch(() => { });
	const onLeave = () => ref.current?.pause();

	return (
		<video
			id="greenVideo"
			ref={ref}
			onMouseEnter={onEnter}
			onMouseLeave={onLeave}
			muted
			playsInline
			{...props}
		/>
	);
}
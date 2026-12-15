import { useState } from "react";
import { TheStopwatch } from "@/components/TheStopwatch";

export function App() {
	const [showStopwatch, setShowStopwatch] = useState(true);

	return (
		<main className="app">
			<h1>Stopwatch</h1>

			<label className="visibility-control">
				<input
					type="checkbox"
					checked={showStopwatch}
					onChange={(event) => {
						setShowStopwatch(event.target.checked);
					}}
				/>
				Show stopwatch
			</label>

			{showStopwatch && <TheStopwatch />}
		</main>
	);
}

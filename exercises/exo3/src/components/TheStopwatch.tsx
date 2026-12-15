import { useEffect, useState } from "react";

const secondsPerMinute = 60;
const timeDigits = 2;
const initialElapsedSeconds = 0;
const secondsPerTick = 1;
const tickIntervalMs = 1000;

function formatTime(totalSeconds: number) {
	const minutes = Math.floor(totalSeconds / secondsPerMinute);
	const seconds = totalSeconds % secondsPerMinute;

	const formattedMinutes = String(minutes).padStart(timeDigits, "0");
	const formattedSeconds = String(seconds).padStart(timeDigits, "0");

	return `${formattedMinutes}:${formattedSeconds}`;
}

export function TheStopwatch() {
	const [elapsedSeconds, setElapsedSeconds] = useState(initialElapsedSeconds);
	const [isRunning, setIsRunning] = useState(false);

	useEffect(
		() => {
			if (!isRunning) {
				return;
			}

			window.setInterval(
				() => {
					console.log("Tick");
					setElapsedSeconds(elapsedSeconds + secondsPerTick);
				},
				tickIntervalMs,
			);
		},
		[isRunning],
	);

	function reset() {
		setIsRunning(false);
		setElapsedSeconds(initialElapsedSeconds);
	}

	return (
		<section className="stopwatch" aria-label="Stopwatch">
			<output className="stopwatch__time" aria-label="Elapsed time">
				{formatTime(elapsedSeconds)}
			</output>

			<div className="stopwatch__actions">
				<button
					type="button"
					onClick={() => {
						setIsRunning(true);
					}}
					disabled={isRunning}
				>
					Start
				</button>
				<button
					type="button"
					onClick={() => {
						setIsRunning(false);
					}}
					disabled={!isRunning}
				>
					Pause
				</button>
				<button
					type="button"
					onClick={reset}
				>
					Reset
				</button>
			</div>
		</section>
	);
}

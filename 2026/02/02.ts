import { getFerquency } from "../../utils/basic-operations";

export function travelCounter(movements: string, waypoints: string) {
	let counter = 0;
	let lastPosition = 0;
	movements.split("").forEach((movement) => {
		const position = waypoints.indexOf(movement);
		const steps = position - lastPosition + (position <= lastPosition ? 6 : 0);
		counter += steps;
		lastPosition = position;
	});
	return counter;
}

export function rearrage(original: string, waypoints: string): string {
	let rearranged = "";

	const letters = getFerquency<string>(original.split(""));
	const wArray = waypoints.split("");

	const bestOrder: string[] = [];
	bestOrder.push(wArray.shift() ?? "");
	while (wArray.length > 0) {
		bestOrder.push(wArray.pop() ?? "");
	}
	for (const letter of bestOrder) {
		rearranged += letter.repeat(letters.get(letter) ?? 0);
	}

	return rearranged;
}

import { getFerquency } from "../../utils/basic-operations";

export function threeCommon(
	numberArray: number[],
	order: "most" | "least",
): number {
	const frequency = getFerquency<number>(numberArray);
	const sortedFrequency = [...frequency.entries()].sort((a, b) =>
		order === "most" ? b[1] - a[1] : a[1] - b[1],
	);
	return sortedFrequency[0][0] * sortedFrequency[1][0] * sortedFrequency[2][0];
}

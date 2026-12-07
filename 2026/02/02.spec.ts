import { describe, it, expect } from "vitest";
import { createArrayFrom } from "../../utils/basic-utils";
import { rearrage, travelCounter } from "./02";

describe("Day 02", () => {
	const examplesOne = createArrayFrom<string>("2026/02/example1.txt", String);
	const expectedOne = [16, 11, 30, 35];
	const originalWaypoints = "roygbv";

	it.each(
		examplesOne.map((example, i) => [
			example,
			expectedOne[i],
			originalWaypoints,
		]),
	)(
		"should return the expected example result ",
		(example, expected, waypoints) => {
			const result = travelCounter(example, waypoints);
			expect(result).toBe(expected);
		},
	);

	it("should return the right task one result", () => {
		const taskOne = createArrayFrom<string>("2026/02/input1.txt", String)[0];
		const expected = 3585;
		const result = travelCounter(taskOne, originalWaypoints);
		expect(result).toBe(expected);
	});

	const examplesTwo = createArrayFrom<string>("2026/02/example2.txt", String);
	const expectedTwo = [32, 33, 55, 103, 19];

	it.each(
		examplesTwo.map((example, i) => [
			example,
			expectedTwo[i],
			originalWaypoints,
		]),
	)(
		"should return the expected example result ",
		(example, expected, waypoints) => {
			const rearranged = rearrage(example, waypoints);
			const result = travelCounter(rearranged, waypoints);
			expect(result).toBe(expected);
		},
	);

	it("should return the right task two result", () => {
		const taskTwo = createArrayFrom<string>("2026/02/input1.txt", String)[0];
		const expected = 5977;
		const result = travelCounter(
			rearrage(taskTwo, originalWaypoints),
			originalWaypoints,
		);
		expect(result).toBe(expected);
	});
});

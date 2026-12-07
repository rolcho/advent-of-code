import { describe, it, expect } from "vitest";
import { createArrayFrom } from "../../utils/basicOperations";
import { threeCommon } from "./01";

describe("Day 01", () => {
	it("should be pass the most common example", () => {
		const mostCommons = 186276;
		const loadedArray = createArrayFrom<number>("2026/01/example.txt", Number);

		const result = threeCommon(loadedArray, "most");

		expect(result).toBe(mostCommons);
	});
	it("should be pass the most common task", () => {
		const loadedArray = createArrayFrom<number>("2026/01/input.txt", Number);

		const result = threeCommon(loadedArray, "most");

		expect(result).toBe(369234600);
	});
	it("should be pass the least common task", () => {
		const loadedArray = createArrayFrom<number>("2026/01/input.txt", Number);

		const result = threeCommon(loadedArray, "least");

		expect(result).toBe(449414595);
	});
});

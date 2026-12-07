import { readFileSync } from "fs";
import path from "path";

export function createArrayFrom<T>(
	location: string,
	parser: (value: string) => T,
) {
	const fileAddress = path.join(process.cwd(), location);
	return readFileSync(fileAddress, "utf8").trim().split("\n").map(parser);
}

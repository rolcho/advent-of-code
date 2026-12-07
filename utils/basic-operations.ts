export function getFerquency<T>(elements: T[]): Map<T, number> {
	const frequency = new Map<T, number>();

	for (const element of elements) {
		frequency.set(element, (frequency.get(element) ?? 0) + 1);
	}

	return frequency;
}

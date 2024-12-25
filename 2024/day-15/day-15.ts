async function getFileContent(
  contentType: "example" | "input"
): Promise<string> {
  let fileContent = "";
  try {
    const input = Bun.file(`${__dirname}/${contentType}.txt`);
    fileContent = (await input.text()).trim();
  } catch (error) {
    console.error(error);
  }
  return fileContent;
}
function waitForSeconds(seconds: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, seconds * 1000);
  });
}
function printMatrix(m: string[][]) {
  let s = "";
  for (const row of m) {
    s += `${row.join("")}\n`;
  }
  console.clear();
  console.log(s);
}
function preProcess(str: string): {
  items: string[][];
  route: string[];
} {
  const [map, routeStr] = str.split("\n\n");
  const route = routeStr.split("\n").join("").split("");
  const items = map.split("\n").map((l) => l.split(""));
  return { items, route };
}

type Coordinates = { row: number; col: number };
function getNextFree(
  start: Coordinates,
  direction: Coordinates,
  items: string[][]
): Coordinates | undefined {
  let { row, col } = start;
  while (items[row][col] !== ".") {
    if (items[row][col] === "#") return undefined;
    row += direction.row;
    col += direction.col;
  }
  return { row, col };
}

function getItemPosition(
  items: string[][],
  item: string
): Coordinates | undefined {
  for (let row = 0; row < items.length; row++) {
    for (let col = 0; col < items[0].length; col++) {
      if (items[row][col] === item) return { row, col };
    }
  }
  return undefined;
}

function moveRobot(
  start: Coordinates,
  end: Coordinates,
  direction: Coordinates,
  items: string[][]
): [Coordinates, string[][]] {
  let current = end;
  const prev = (c: Coordinates): Coordinates => ({
    row: c.row - direction.row,
    col: c.col - direction.col,
  });
  while (start.row !== current.row || start.col !== current.col) {
    items[current.row][current.col] =
      items[prev(current).row][prev(current).col];
    current = prev(current);
  }
  items[current.row][current.col] = ".";
  const robot = {
    row: start.row + direction.row,
    col: start.col + direction.col,
  };
  return [robot, items];
}
function sumCoordinates(items: string[][]): number {
  let sum = 0;
  for (let row = 0; row < items.length; row++) {
    for (let col = 0; col < items[0].length; col++) {
      if (items[row][col] === "O") sum += row * 100 + col;
    }
  }
  return sum;
}
async function main() {
  const directions = {
    "^": { row: -1, col: 0 },
    v: { row: 1, col: 0 },
    "<": { row: 0, col: -1 },
    ">": { row: 0, col: 1 },
  } as const;
  const fileContent = await getFileContent("input");
  let { items, route } = preProcess(fileContent);
  let robot = getItemPosition(items, "@");

  for (const r of route) {
    if (robot === undefined) continue;
    const nextFree = getNextFree(robot, directions[r], items);
    if (nextFree === undefined) continue;
    [robot, items] = moveRobot(robot, nextFree, directions[r], items);
  }

  console.log(sumCoordinates(items));
}
main();

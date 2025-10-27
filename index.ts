import { Address, beginCell } from "@ton/core";
import { randomAddress } from "@ton/test-utils";
import { runtime, Cell, text, trace } from "@tact-lang/ton-assembly/dist";
import * as fs from "fs/promises";


const main = async () => {
  const fileBuffer = await fs.readFile(process.argv[2]);
  const codeCell = Cell.fromBoc(fileBuffer)[0];
  const res = runtime.decompileCell(codeCell);
  const assembly = text.print(res);
  const parsedAssembly = text.parse("asm.tasm", assembly);

  if (parsedAssembly.$ === "ParseFailure") {
    return;
  }

  const [newCell, mapping] = runtime.compileCellWithMapping(
    parsedAssembly.instructions
  );
  const mapInfo = trace.createMappingInfo(mapping);

  const coveredLinesFile = await fs.readFile(process.argv[3], "utf-8");
  const lines = coveredLinesFile.split('\n')

  const plusLines: number[] = []

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    if (line === '') continue;

    const parts = line.split(/\s+/);

    const hash = parts[0];
    const numberStr = parts[1];
    const offset = parseInt(numberStr);

    const cellInfo = mapInfo.cells[hash.toLowerCase()];
    if (!cellInfo) continue;

    const instrInfo = cellInfo.instructions.find((v) => v.offset === offset);
    if (!instrInfo || !instrInfo.loc) continue;

    plusLines.push(instrInfo.loc.line);
  }

  const result = assembly.split('\n')
    .map((line, index) => {
        const lineNumber = index;
        const symbol = plusLines.includes(lineNumber) ? "+++" : "---";
        return `${symbol} ${line}`;
    })
    .join('\n');

  console.log(result)

  if (process.argv.length >= 5) {
    await fs.writeFile(process.argv[4], result);
  }
};

void main();


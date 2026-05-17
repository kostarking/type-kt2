import * as fs from "fs";
import { SimpleLogParser } from "./parsers/LogParser";
import { StatisticsCollector } from "./statistics/StatisticsCollector";
import { ColorStatistics } from "./statistics/ColorStatistics";
import { TypeStatistics } from "./statistics/TypeStatistics";

const LOG_FILE = "./logs.txt";

function main(): void {
  const content = fs.readFileSync(LOG_FILE, "utf-8");
  const lines = content.split("\n");
  const parser = new SimpleLogParser();
  const entries = parser.parse(lines);

  console.log(`Прочитано записей: ${entries.length}`);

  const collector = new StatisticsCollector([
    new ColorStatistics(),
    new TypeStatistics(),
  ]);

  collector.process(entries);
  collector.printAll();
}

main();

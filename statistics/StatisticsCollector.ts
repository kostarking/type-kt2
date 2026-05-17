import { LogEntry } from "../models/LogEntry";
import { ColorStatistics } from "./ColorStatistics";
import { TypeStatistics } from "./TypeStatistics";

export interface IStatistics {
  collect(entries: LogEntry[]): void;
  print(): void;
}

export class StatisticsCollector {
  constructor(private collectors: IStatistics[]) {}

  process(entries: LogEntry[]): void {
    for (const collector of this.collectors) {
      collector.collect(entries);
    }
  }

  printAll(): void {
    for (const collector of this.collectors) {
      collector.print();
    }
  }
}

import { LogEntry } from "../models/LogEntry";
import { Figure } from "../models/Figure";

export interface ILogParser {
  parse(lines: string[]): LogEntry[];
}

export class SimpleLogParser implements ILogParser {
  parse(lines: string[]): LogEntry[] {
    return lines
      .map((line) => line.trim())
      .filter((line) => line.length > 0)
      .map((line) => {
        const parts = line.split(/\s+/);
        const timestamp = `${parts[0]} ${parts[1]}`;
        const type = parts[2];
        const color = parts[3];
        return new LogEntry(timestamp, new Figure(type, color));
      });
  }
}

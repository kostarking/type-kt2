import { LogEntry } from "../models/LogEntry";

export class ColorStatistics {
  private counts = new Map<string, number>();

  collect(entries: LogEntry[]): void {
    for (const entry of entries) {
      const color = entry.figure.color;
      this.counts.set(color, (this.counts.get(color) || 0) + 1);
    }
  }

  getResult(): Record<string, number> {
    return Object.fromEntries(this.counts);
  }

  print(): void {
    console.log("Статистика по цветам:");
    for (const [color, count] of this.counts) {
      console.log(`  ${color}: ${count}`);
    }
  }
}

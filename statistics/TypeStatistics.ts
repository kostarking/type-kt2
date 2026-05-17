import { LogEntry } from "../models/LogEntry";

export class TypeStatistics {
  private counts = new Map<string, number>();

  collect(entries: LogEntry[]): void {
    for (const entry of entries) {
      const type = entry.figure.type;
      this.counts.set(type, (this.counts.get(type) || 0) + 1);
    }
  }

  getResult(): Record<string, number> {
    return Object.fromEntries(this.counts);
  }

  print(): void {
    console.log("\n📊 Статистика по типам:");
    for (const [type, count] of this.counts) {
      console.log(`  ${type}: ${count}`);
    }
  }
}

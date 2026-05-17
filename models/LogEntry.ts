export class LogEntry {
  readonly timestamp: string;
  readonly figure: Figure;

  constructor(timestamp: string, figure: Figure) {
    this.timestamp = timestamp;
    this.figure = figure;
  }
}

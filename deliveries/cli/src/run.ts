export const WORK_IN_PROCESS_MESSAGE = "working in process.";

export type WriteLine = (message: string) => void;

export function run(
  _args: readonly string[],
  writeLine: WriteLine = console.log,
): number {
  writeLine(WORK_IN_PROCESS_MESSAGE);
  return 0;
}

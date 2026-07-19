import { describe, expect, test } from "bun:test";

import { run, WORK_IN_PROCESS_MESSAGE } from "../src/run.ts";

describe("IntentLoom CLI", () => {
  test("prints the work-in-process message", () => {
    const output: string[] = [];

    const exitCode = run([], (message) => output.push(message));

    expect(exitCode).toBe(0);
    expect(output).toEqual([WORK_IN_PROCESS_MESSAGE]);
  });

  test("currently accepts and ignores command arguments", () => {
    const output: string[] = [];

    const exitCode = run(["xxxx"], (message) => output.push(message));

    expect(exitCode).toBe(0);
    expect(output).toEqual(["working in process."]);
  });
});

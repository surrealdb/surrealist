import { expect, test } from "bun:test";
import { surqlDurationToSeconds } from "../src/util/duration";

test("converts GraphQL timings in milliseconds to seconds", () => {
	expect(surqlDurationToSeconds("1250.50ms")).toBe(1.2505);
	expect(surqlDurationToSeconds("0.25ms")).toBe(0.00025);
});

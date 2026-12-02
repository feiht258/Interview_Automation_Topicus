const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { e2e } = require("../cypress.config");

function runReport(t, tests) {
  const projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), "topicus-summary-"));
  t.after(() => fs.rmSync(projectRoot, { recursive: true, force: true }));
  const hooks = new Map();
  e2e.setupNodeEvents((event, fn) => hooks.set(event, fn), {
    projectRoot,
    specPattern: e2e.specPattern,
    expose: {},
  });
  const previous = process.env.CI_TEST_SUITE;
  process.env.CI_TEST_SUITE = "regression";
  try {
    assert.ok(hooks.has("after:run"), "a finished run should publish its report");
    let error;
    try {
      hooks.get("after:run")({ runs: [{ tests }] });
    } catch (err) {
      error = err;
    }
    return { error, markdown: fs.readFileSync(path.join(projectRoot, "reports/summary.md"), "utf8") };
  } finally {
    if (previous === undefined) delete process.env.CI_TEST_SUITE;
    else process.env.CI_TEST_SUITE = previous;
  }
}

function result(id, state, attempts = [state]) {
  return {
    title: ["Registration", id + " - Form check"],
    state,
    attempts: attempts.map((state) => ({ state })),
  };
}

test("shows each passing case and distinguishes a pass after retry", (t) => {
  const { error, markdown } = runReport(t, [
    result("PF-00", "passed"),
    result("PF-01", "passed", ["failed", "passed"]),
    result("PF-02", "passed"),
  ]);
  assert.ifError(error);
  assert.match(markdown, /PF-00 \| Form check \| Passed/);
  assert.match(markdown, /PF-01 \| Form check \| Passed after 1 retry/);
  assert.match(markdown, /PF-02 \| Form check \| Passed/);
});

test("publishes failures, skips and missing cases before failing the report gate", (t) => {
  const { error, markdown } = runReport(t, [result("PF-00", "failed"), result("PF-01", "pending")]);
  assert.ok(error);
  assert.match(markdown, /PF-00 \| Form check \| Failed/);
  assert.match(markdown, /PF-01 \| Form check \| Skipped/);
  assert.match(markdown, /PF-02 \| [^|]+ \| Not run/);
});

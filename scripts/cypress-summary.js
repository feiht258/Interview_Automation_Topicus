const fs = require("node:fs");
const path = require("node:path");

const suites = {
  smoke: ["PF-00", "PF-01"],
  regression: ["PF-00", "PF-01", "PF-02"],
};

function status(test) {
  if (test.state === "pending" || test.state === "skipped") return "Skipped";
  if (test.state !== "passed") return "Failed";
  const retries = test.attempts.length - 1;
  return retries > 0 ? `Passed after ${retries} ${retries === 1 ? "retry" : "retries"}` : "Passed";
}

function writeSummary(results, projectRoot, suite) {
  if (!results) return;
  const rows = (results.runs ?? []).flatMap((run) =>
    (run.tests ?? []).map((test) => {
      const title = test.title.at(-1);
      const match = /^(PF-\d+) - (.+)$/u.exec(title);
      const name = (match?.[2] ?? title).replace(/[\r\n]+/g, " ").replace(/\|/g, "\\|");
      return { id: match?.[1] ?? "Unknown", name, status: status(test) };
    }),
  );
  const expected = suites[suite];
  const ids = rows.map((row) => row.id).sort();
  const complete = !expected || ids.join(",") === expected.join(",");
  for (const id of expected ?? []) {
    if (!ids.includes(id)) rows.push({ id, name: "No result recorded", status: "Not run" });
  }
  const markdown = [
    `## Cypress results${expected ? ": " + suite : ""}`,
    "",
    "| Case | Test | Result |",
    "| --- | --- | --- |",
    ...rows
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((row) => `| ${row.id} | ${row.name} | ${row.status} |`),
  ];
  if (!rows.length) markdown.push("", "No test results were recorded.");
  if (!complete) markdown.push("", "The reported case IDs do not match the selected suite.");
  const directory = path.join(projectRoot, "reports");
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, "summary.md"), markdown.join("\n") + "\n");
  if (expected && (!complete || rows.some((row) => !row.status.startsWith("Passed")))) {
    throw new Error("The selected suite did not pass in full. See the Cypress summary.");
  }
}

module.exports = { writeSummary };

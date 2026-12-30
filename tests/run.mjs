import { readFile, writeFile } from "node:fs/promises";
const URL_ = process.env.TEST_URL || "http://localhost:3000";
const cases = JSON.parse(await readFile("tests/briefs.json", "utf8"));
const results = [];
for (const [i, brief] of cases.entries()) {
  let status, output;
  try {
    const r = await fetch(`${URL_}/api/analyze`, {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ brief }),
    });
    status = r.status; output = await r.json();
  } catch (e) { status = 0; output = { error: e.message }; }
  results.push({ case: i + 1, brief, status, output });
  console.log(i + 1, status);
  await writeFile("tests/results.json", JSON.stringify(results, null, 2));
  await new Promise((done) => setTimeout(done, 15000));
}

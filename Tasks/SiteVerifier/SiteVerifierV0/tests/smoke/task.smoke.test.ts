// End-to-end smoke test: runs the built task the way an agent does (INPUT_* env
// vars, real task-lib, real HTTP) against a local server. Needs `npm run build`.
// SMOKE_NODE=/path/to/node runs the task on another runtime, e.g. Node 20.
import { execFile } from "child_process";
import * as http from "http";
import { AddressInfo } from "net";
import * as path from "path";

const entry = path.resolve(__dirname, "../../src/SiteVerifier.js");
const node = process.env.SMOKE_NODE || process.execPath;
// Node older than 20.19 cannot require() an ES module. Reproduce that on the
// current runtime; with SMOKE_NODE the chosen runtime behaves as it really does.
const nodeFlags = process.env.SMOKE_NODE ? [] : ["--no-experimental-require-module"];

let server: http.Server;
let base: string;

beforeAll((done) => {
  server = http.createServer((req, res) => {
    if (req.url === "/html") {
      res.setHeader("Content-Type", "text/html");
      res.end('<html><body><h1 class="title">Hello</h1></body></html>');
    } else if (req.url === "/private") {
      const ok = req.headers.authorization === `Basic ${Buffer.from("u:p").toString("base64")}`;
      res.statusCode = ok ? 200 : 401;
      res.end();
    } else {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify({ status: { value: "up" } }));
    }
  });
  server.listen(0, "127.0.0.1", () => {
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

function runTask(inputs: Record<string, string>): Promise<string> {
  const defaults = {
    httpMethod: "GET",
    expectedStatusCode: "200",
    useAuthentication: "false",
    authenticationMethod: "basic",
    contentType: "application/json",
    maxRetries: "1",
    delayBetweenRetries: "0",
  };
  const env: NodeJS.ProcessEnv = { PATH: process.env.PATH };
  for (const [name, value] of Object.entries({ ...defaults, ...inputs })) {
    env[`INPUT_${name.toUpperCase()}`] = value;
  }
  return new Promise((resolve, reject) => {
    execFile(node, [...nodeFlags, entry], { env }, (error, stdout) =>
      error ? reject(error) : resolve(stdout)
    );
  });
}

const succeeded = "##vso[task.complete result=Succeeded;]";
const failed = "##vso[task.complete result=Failed;]";

describe("built task", () => {
  it("matches a JSON path", async () => {
    const out = await runTask({
      siteUrl: `${base}/json`,
      responseFilterPath: "status.value",
      expectedPayload: "up",
    });
    expect(out).toContain(succeeded);
  });

  it("matches an HTML CSS selector (cheerio)", async () => {
    const out = await runTask({
      siteUrl: `${base}/html`,
      contentType: "text/html",
      responseFilterPath: "h1.title",
      expectedPayload: "Hello",
    });
    expect(out).toContain(succeeded);
  });

  it("sends basic authentication", async () => {
    const out = await runTask({
      siteUrl: `${base}/private`,
      useAuthentication: "true",
      environmentVariables: "SITE_USERNAME=u\nSITE_PASSWORD=p",
    });
    expect(out).toContain(succeeded);
  });

  it("fails on an unexpected status code", async () => {
    const out = await runTask({ siteUrl: `${base}/json`, expectedStatusCode: "201" });
    expect(out).toContain(failed);
  });
});

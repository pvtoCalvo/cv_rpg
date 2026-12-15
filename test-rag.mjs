// Run with npm run test:rag after a production build. Uses a fresh Chrome
// profile and the real WASM binaries, embeddings and chat model.
import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { preview } from "vite";

const server = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
let browser;
try {
  browser = await chromium.launch({ channel: "chrome" });
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  const base = "http://127.0.0.1:" + server.httpServer.address().port;
  const requests = [];
  const failures = [];
  page.on("pageerror", error => failures.push(error.message));
  page.on("request", r => {
    if (/^https?:/.test(r.url())) requests.push(new URL(r.url()));
  });
  const models = () => requests.filter(u => u.pathname.endsWith(".gguf"));
  page.setDefaultTimeout(90000);
  await page.goto(base + "/es/");
  const open = () => page.locator(".ask-open").click();
  async function activate() {
    await open();
    await page.locator(".ask-action").click();
    await page.locator(".ask input, .ask [role=alert]").first().waitFor();
    assert.equal(await page.locator(".ask [role=alert]").count(), 0, "AI initialization failed");
  }
  await page.locator(".ask-open").waitFor();
  assert.ok(!requests.some(r => /ragEngine|\.wasm|\.gguf/.test(r.pathname)));
  await activate();
  assert.equal(models().length, 2);
  assert.ok(requests.some(r => r.pathname.endsWith(".wasm")));
  // Exercise inference with network access disabled, including a language switch.
  await context.setOffline(true);
  async function check(q, lang, match) {
    const start = Date.now();
    const responses = page.locator(".ask-reply");
    const count = await responses.count();
    await page.locator(".ask input").fill(q);
    await page.locator(".ask input").press("Enter");
    const reply = responses.nth(count);
    await reply.waitFor();
    const text = await reply.innerText();
    console.log(q, Date.now() - start + " ms", text);
    assert.equal(await reply.getAttribute("lang"), lang);
    assert.match(text, match);
    assert.equal(await page.locator(".ask article").last().locator("details, a").count(), 0);
  }
  await check("¿Tiene experiencia?", "es", /^Sí.*10 años.*AWS/);
  await check("¿Sabe de K8s?", "es", /^Sí.*Kubernetes/);
  await context.setOffline(false);
  await page.reload();
  await activate();
  assert.equal(await page.locator(".ask-reply").count(), 2);
  await context.setOffline(true);
  await check("¿Dónde lo usó?", "es", /KRAM.PRO|Comunistone|BB Phone/);
  await check("¿Qué versiones actualizó?", "es", /1\.20.*1\.22/);
  await check("¿Y con Rust?", "es", /No tengo ese dato/);
  await check("que sabe hacer cristo", "es", /AWS|Kubernetes|Claude|OpenAI|Amazon EKS/);
  await check("que sabe hacer cristo\\\\ 🎮", "es", /AWS|Kubernetes|Claude|OpenAI|Amazon EKS/);
  await check("What has he done with EKS?", "en", /Amazon EKS/);
  await check("¿Tiene experiencia con AWS?", "es", /AWS/);
  await check("¿Qué certificaciones tiene?", "es", /AWS Certified Solutions Architect.*Claude Certified Architect/);
  await check("¿Qué versiones de Kubernetes actualizó en producción?", "es", /1\.20.*1\.22/);
  await check("How many people did he manage?", "en", /10 architects and engineers/);
  await check("¿Qué ha hecho en IA?", "es", /Claude|GPU|MLOps/);
  await check("Has he deployed models on accelerators?", "en", /GPU/);
  await check("¿Cuánto gana al mes?", "es", /No tengo ese dato/);
  await check("¿Cuál es su comida favorita?", "es", /No tengo ese dato/);
  await check("What's his salary?", "en", /don.t have/);
  await check("hola", "es", /Hola/);
  await check("trabajas con aws", "es", /^Sí.*AWS/);
  await check("¿Y con IA?", "es", /Claude|OpenAI|MLOps/);
  await check("Do you know Kubernetes?", "en", /^Yes.*Kubernetes/);
  await check("Can you give me an example?", "en", /Comunistone.*1\.20.*1\.22/);
  await context.setOffline(false);
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(base + "/");
  await activate();
  assert.equal(models().length, 2, "Models were downloaded again");
  assert.ok(await page.locator(".ask").evaluate(el => el.scrollWidth <= el.clientWidth));
  assert.ok(await page.locator(".ask-reply").count() > 10);
  await page.getByRole("button", { name: "Clear history" }).click();
  assert.equal(await page.locator(".ask-reply").count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem("cv-quest.chat.v1")), null);
  await page.getByRole("button", { name: "Remove models" }).click();
  await page.getByRole("button", { name: "Enable local AI" }).waitFor();
  assert.ok(requests.every(r => r.origin === base && !r.search), "Unexpected external or query request");
  assert.deepEqual(failures, []);
  console.log("OK · first-person dialogue, follow-ups, cache and mobile layout");
} finally {
  await browser?.close();
  server.httpServer.close();
}

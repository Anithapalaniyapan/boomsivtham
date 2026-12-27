import { createServer } from "vite";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import assert from "node:assert/strict";
import { access } from "node:fs/promises";
const server = await createServer({
  server: { middlewareMode: true, hmr: false },
  appType: "custom", optimizeDeps: {noDiscovery: true},
});
try {
  const App = (await server.ssrLoadModule("/src/App.tsx")).default;
  for (const pathname of ["/", "/services", "/services/"]) {
    globalThis.location = { pathname };
    const html = renderToStaticMarkup(createElement(App));
    assert.match(html, /Boomsivtham/);
    if (pathname === "/") {
      assert.equal(html.split("/services?service=").length - 1, 4);
      assert.match(html, /Square duct/);
    } else {
      assert.equal(html.split("<option ").length - 1, 10);
      assert.match(html, /Service finder/);
    }
    console.log(pathname, "OK");
  }
  for (const file of [
    "index.html",
    "services/index.html",
    "duct.png",
    "services.png",
  ])
    await access("dist/" + file);
} finally {
  await server.close();
}


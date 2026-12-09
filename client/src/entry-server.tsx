import { renderToPipeableStream } from "react-dom/server";
import { Writable } from "node:stream";
import App from "./App";

export { pages, getPageMeta, SITE_URL } from "@/lib/seo";

/** Renders a route to HTML after all lazy pages have resolved. Used by scripts/prerender.mjs. */
export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = "";
    const sink = new Writable({
      write(chunk, _enc, cb) {
        html += chunk.toString();
        cb();
      },
      final(cb) {
        resolve(html);
        cb();
      },
    });
    const stream = renderToPipeableStream(<App ssrPath={path} />, {
      onAllReady() {
        stream.pipe(sink);
      },
      onShellError: reject,
      onError(err) {
        reject(err);
      },
    });
  });
}

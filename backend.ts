#!/usr/bin/env -S deno run -A --unstable-raw-imports

import { WebUI } from "jsr:@webui/deno-webui@2.5.9";
import frontend from "./frontend.html" with {type: 'text'};
import $ from "jsr:@david/dax@0.42.0";


const myWindow = new WebUI();
myWindow.bind("xlogo", async () => { await $`xlogo`; });
myWindow.bind("uptime", async () => {
  const uptime = await $`uptime`.text()
  myWindow.run(`window.postMessage('${uptime}');`);
});
myWindow.bind("send", e => console.log(e.arg.number(0),e.arg.string(3)));
myWindow.bind("exit", () => WebUI.exit());

myWindow.run(`console.log("log from backend in the UI");`);
setTimeout(()=> myWindow.run(`window.postMessage('event from the backend');`), 4000)

// await myWindow.showBrowser(frontend, WebUI.Browser.AnyBrowser);
await myWindow.showBrowser(frontend, WebUI.Browser.ChromiumBased);

await WebUI.wait();

console.log("Done.");

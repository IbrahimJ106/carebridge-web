// Actions shared with peer open agentic websites via bridge/action-bridge.html.
// Shares only public, read-only directory data (never private visitor care plans or appointments).
import { App } from "../script.js";
import { trustedHtml } from "../runtime/trusted-types.js";

class BridgeActions {
  // Public directory read returns only public resource listings shown on index.html.
  static CALLERS = ["*"];

  static PAGE = new URL("../index.html", import.meta.url).href;

  static registerActions(actions) {
    actions.register(BridgeActions.readDirectoryAction());
  }

  static readDirectoryAction() {
    return {
      name: "get_directory_state",
      description: "Read CareBridge Web's public community health and local aid directory (clinics, pharmacies, maternal care, food aid, hours, accessibility, languages, cost tiers) and site policies. Read-only; changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false
      },
      execute: BridgeActions.readDirectory
    };
  }

  static async readDirectory() {
    const page = await BridgeActions.readPage(BridgeActions.PAGE);
    return {
      today: App.today(),
      directory: App.directoryState(),
      pageFacts: App.factsIn(page)
    };
  }

  static async readPage(url) {
    if (typeof DOMParser === "undefined") {
      throw new Error("Reading the site's page needs a browser.");
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`The site's page answered ${response.status}.`);
    }
    const page = new DOMParser().parseFromString(trustedHtml(await response.text()), "text/html");
    const base = page.createElement("base");
    base.href = url;
    page.head.prepend(base);
    return page;
  }
}

export const registerActions = BridgeActions.registerActions;

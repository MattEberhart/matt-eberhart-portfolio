import { bindings, defineConfig, defineWorker, triggers } from "cf/config";

export default defineConfig({
  accountId: "06df77742a35650fe5fa8ec1bd8be577",
  worker: defineWorker({
    name: "matt-eberhart-portfolio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-21",
    observability: { enabled: true, issues: { enabled: true } },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    // The live domain. Its DNS records must stay "Proxied" for these to apply.
    triggers: [
      triggers.fetch({ pattern: "www.matteberhart.com/*", zone: "matteberhart.com" }),
    ],
    env: {
      ASSETS: bindings.assets(),
      // Secrets are declared here without values; undeclared ones never reach process.env.
      RESEND_API_KEY: bindings.secret(),
    },
  }),
});

import "dotenv/config";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const config: any = {
  runner: "local",
  specs: ["./features-web/**/*.feature"],
  maxInstances: 1,

  capabilities: [
    {
      browserName: "chrome",
      "goog:chromeOptions": {
        args: [
          "--headless=new",
          "--no-sandbox",
          "--disable-dev-shm-usage",
          "--window-size=1400,1000",
        ],
      },
    },
  ],

  logLevel: "warn",
  waitforTimeout: 15000,
  framework: "@wdio/cucumber-framework",
  reporters: ["spec"],

  cucumberOpts: {
    require: ["./features-web/step-definitions/**/*.ts"],
    requireModule: ["ts-node/register"],
    timeout: 60000,
  },
};

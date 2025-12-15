import * as Sentry from "@sentry/node";

Sentry.init({
  dsn: "https://1fdab97cbc6a4f4c041923c5ff0a2c75@o4510534178701312.ingest.us.sentry.io/4510534183354368",
  sendDefaultPii: true,
  integrations : [
    Sentry.mongooseIntegration()
  ]
});

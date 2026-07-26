import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["nl", "en", "de", "fr"],
  defaultLocale: "nl",
  localePrefix: "never",
});

export const config = {
  matcher: ["/"],
};

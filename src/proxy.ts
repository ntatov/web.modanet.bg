import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// / → /bg, /машини без език → /bg/…; езикът винаги е в адреса.
export default createMiddleware(routing);

export const config = {
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};

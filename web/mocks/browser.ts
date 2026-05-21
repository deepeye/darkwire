import { setupWorker } from "msw/browser";
import { authHandlers } from "./handlers/auth";
import { contentHandlers } from "./handlers/content";
import { creatorHandlers } from "./handlers/creator";
import { revenueHandlers } from "./handlers/revenue";
import { userHandlers } from "./handlers/user";

export const worker = setupWorker(
  ...authHandlers,
  ...contentHandlers,
  ...creatorHandlers,
  ...revenueHandlers,
  ...userHandlers,
);

export async function enableMocking() {
  if (process.env.NODE_ENV !== "development") {
    return;
  }
  return worker.start({ onUnhandledRequest: "bypass" });
}
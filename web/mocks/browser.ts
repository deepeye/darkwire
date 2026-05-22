import { setupWorker } from "msw/browser";
import { authHandlers } from "./handlers/auth";
import { contentHandlers } from "./handlers/content";
import { creatorHandlers } from "./handlers/creator";
import { revenueHandlers } from "./handlers/revenue";
import { userHandlers } from "./handlers/user";
import { notificationHandlers } from "./handlers/notification";
import { commentHandlers } from "./handlers/comment";

export const worker = setupWorker(
  ...authHandlers,
  ...contentHandlers,
  ...creatorHandlers,
  ...revenueHandlers,
  ...userHandlers,
  ...notificationHandlers,
  ...commentHandlers,
);

export async function enableMocking() {
  if (process.env.NODE_ENV !== "development") {
    return;
  }
  return worker.start({ onUnhandledRequest: "bypass" });
}
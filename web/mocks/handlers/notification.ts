import { http, HttpResponse, delay } from "msw";
import notificationsData from "../data/notifications.json";
import type { Notification, NotificationTab } from "@/types/notification";

const data = notificationsData as Notification[];

export const notificationHandlers = [
  http.get("/api/notifications", async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const tab = (url.searchParams.get("tab") || "all") as NotificationTab;

    let filtered = data;
    if (tab === "interaction") {
      filtered = data.filter((n) => ["subscription", "comment"].includes(n.type));
    } else if (tab === "system") {
      filtered = data.filter((n) => ["system", "approval", "revenue"].includes(n.type));
    }

    return HttpResponse.json({ data: filtered, message: "ok" });
  }),
];
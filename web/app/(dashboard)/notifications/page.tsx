import { NotificationList } from "@/components/notification/notification-list";

const NotificationsPage = () => {
  return (
    <div className="container px-6 py-8">
      <h1 className="font-heading text-3xl font-bold mb-6">通知中心</h1>
      <div className="max-w-[680px] mx-auto rounded-lg border border-border/50 bg-card">
        <NotificationList />
      </div>
    </div>
  );
};

export default NotificationsPage;
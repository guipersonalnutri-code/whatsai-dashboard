import DashboardCards from "@/components/dashboard/DashboardCards";
import ActivityChart from "@/components/dashboard/ActivityChart";
import RecentConversations from "@/components/dashboard/RecentConversations";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">
          Bem-vindo ao WhatsAI Pro 👋
        </h1>

        <p className="mt-2 text-muted-foreground">
          Acompanhe as principais métricas da sua operação.
        </p>
      </div>

      <DashboardCards />

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ActivityChart />
        </div>

        <RecentConversations />
      </div>
    </div>
  );
}
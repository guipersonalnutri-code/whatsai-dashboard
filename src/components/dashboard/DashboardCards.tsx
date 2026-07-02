import StatsCard from "./StatsCard";
import { useDashboard } from "@/hooks/useDashboard";

export default function DashboardCards() {
  const { data, isLoading, isError } = useDashboard();

  if (isLoading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 rounded-xl border animate-pulse bg-muted"
          />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="rounded-xl border border-red-300 bg-red-50 p-6 text-red-600">
        Não foi possível carregar os indicadores do dashboard.
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatsCard
        title="Clientes"
        value={data.customers}
        icon="👥"
      />

      <StatsCard
        title="Conversas"
        value={data.conversations}
        icon="💬"
      />

      <StatsCard
        title="Mensagens"
        value={data.messages}
        icon="📩"
      />

      <StatsCard
        title="IA"
        value={data.aiStatus}
        icon="🤖"
      />
    </div>
  );
}
import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

import { activityData } from "@/data/dashboard";

const chartConfig = {
  mensagens: {
    label: "Mensagens",
  },
};

export default function ActivityChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade da Semana</CardTitle>
      </CardHeader>

      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="h-[300px] w-full"
        >
          <BarChart data={activityData}>
            <CartesianGrid vertical={false} />

            <XAxis dataKey="day" />

            <ChartTooltip
              content={<ChartTooltipContent />}
            />

            <Bar
              dataKey="mensagens"
              radius={6}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  title: string;
  value: string | number;
  icon: string;
}

export default function StatsCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <Card className="shadow-sm">
      <CardContent className="flex items-center justify-between p-6">
        <div>
          <p className="text-sm text-muted-foreground">
            {title}
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            {value}
          </h2>
        </div>

        <div className="text-4xl">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
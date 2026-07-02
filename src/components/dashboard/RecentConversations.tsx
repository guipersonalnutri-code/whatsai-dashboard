import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { recentConversations } from "@/data/dashboard";

export default function RecentConversations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Conversas Recentes
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          {recentConversations.map((conversation) => (
            <div
              key={conversation.name}
              className="rounded-lg border p-4"
            >
              <p className="font-semibold">
                {conversation.name}
              </p>

              <p className="text-sm text-muted-foreground">
                {conversation.message}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
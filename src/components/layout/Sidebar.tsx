import {
  LayoutDashboard,
  MessageSquare,
  Users,
  Bot,
  Settings,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Conversas",
    icon: MessageSquare,
  },
  {
    title: "Clientes",
    icon: Users,
  },
  {
    title: "Assistente",
    icon: Bot,
  },
  {
    title: "Configurações",
    icon: Settings,
  },
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white">
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold">
          🤖 WhatsAI Pro
        </h1>
      </div>

      <nav className="p-4">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className="mb-2 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left transition hover:bg-slate-100"
            >
              <Icon size={20} />

              {item.title}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
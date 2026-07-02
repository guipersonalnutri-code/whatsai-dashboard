export default function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-8">
      <div>
        <h2 className="text-xl font-semibold">
          Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 font-semibold">
          G
        </div>

        <div>
          <p className="font-medium">
            Guilherme
          </p>

          <p className="text-sm text-gray-500">
            Administrador
          </p>
        </div>
      </div>
    </header>
  );
}
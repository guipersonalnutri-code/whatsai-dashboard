import { useEffect, useState } from "react";

function App() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch("http://localhost:3000/dashboard")
      .then((response) => response.json())
      .then((json) => setData(json))
      .catch(console.error);
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">
        Teste Backend
      </h1>

      <pre className="mt-6 rounded bg-slate-900 p-6 text-green-400">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default App;
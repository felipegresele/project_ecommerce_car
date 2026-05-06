import { useListarCarros } from "../api/carro";
import type { CarroResponseSchema } from "../schemas/carroSchema";

export default function ListaCarros() {
  const { data: dataListaCarros, isLoading, isError } = useListarCarros();

  if (isLoading) {
    return <p className="text-center mt-10">Carregando carros...</p>;
  }

  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Erro ao carregar dados...
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        Listagem dos Carros
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dataListaCarros?.content.map((item: CarroResponseSchema) => (
          <div
            key={`${item.marca}-${item.modelo}-${item.ano}`}
            className="bg-white rounded-2xl shadow-md p-5 hover:shadow-xl transition duration-300"
          >
            <h2 className="text-xl font-semibold mb-2">
              {item.marca} {item.modelo}
            </h2>

            <p className="text-gray-600">
              <span className="font-medium">Ano:</span> {item.ano}
            </p>

            <p className="text-gray-600">
              <span className="font-medium">Estado:</span>{" "}
              <span
                className={`font-semibold ${
                  item.novo ? "text-green-600" : "text-yellow-600"
                }`}
              >
                {item.novo ? "Novo" : "Usado"}
              </span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

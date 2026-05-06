import type { CarroResponseSchema } from "../../schemas/carroSchema";
import { useExcluirCarro } from "../../api/carro";

export interface Props {
  carroDados: CarroResponseSchema;
  onClose: () => void;
}

export function FormExcluirCarro({ carroDados, onClose }: Props) {
  const { mutate, isPending } = useExcluirCarro();

  function handleDelete() {
    mutate(carroDados.id, {
      onSuccess: () => {
        onClose();
      },
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative w-full max-w-md mx-4 bg-white rounded-2xl shadow-2xl p-6 animate-fadeIn">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Confirmar exclusão
            </h1>
            <p className="text-sm text-gray-500">
              Essa ação não pode ser desfeita
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-lg"
          >
            ✕
          </button>
        </div>

        <div className="bg-gray-100 rounded-lg p-4 mb-5 space-y-1 text-sm">
          <p>
            <span className="font-medium text-gray-700">Marca:</span>{" "}
            {carroDados.marca}
          </p>
          <p>
            <span className="font-medium text-gray-700">Modelo:</span>{" "}
            {carroDados.modelo}
          </p>
          <p>
            <span className="font-medium text-gray-700">Ano:</span>{" "}
            {carroDados.ano}
          </p>
          <p>
            <span className="font-medium text-gray-700">Estado:</span>{" "}
            <span
              className={`font-semibold ${
                carroDados.novo ? "text-green-600" : "text-yellow-600"
              }`}
            >
              {carroDados.novo ? "Novo" : "Usado"}
            </span>
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleDelete}
            disabled={isPending}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50"
          >
            {isPending ? "Excluindo..." : "Excluir"}
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 rounded-lg transition"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}

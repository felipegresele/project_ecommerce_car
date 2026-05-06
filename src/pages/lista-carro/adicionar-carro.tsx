import { Controller, useForm } from "react-hook-form";
import type { CarroRequestSchema } from "../../schemas/carroSchema";
import { useCriarCarro } from "../../api/carro";

export function FormAdicionarCarro() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CarroRequestSchema>({
    defaultValues: {
      marca: "",
      modelo: "",
      ano: 0,
      novo: false,
    },
  });

  const { mutate } = useCriarCarro();

  function onSubmit(data: CarroRequestSchema) {
    mutate(data, {
      onSuccess: () => {
        reset();
      },
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Adicionar Carro
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          <Controller
            control={control}
            name="marca"
            rules={{ required: "Este campo é obrigatório" }}
            render={({ field }) => (
              <div>
                <label className="block text-sm font-medium mb-1">
                  Marca
                </label>
                <input
                  {...field}
                  placeholder="Ex: Toyota"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.marca && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.marca.message}
                  </p>
                )}
              </div>
            )}
          />

          <Controller
            control={control}
            name="modelo"
            rules={{
              required: "Este campo é obrigatório",
              minLength: {
                value: 2,
                message: "Digite no mínimo 2 caracteres",
              },
            }}
            render={({ field }) => (
              <div>
                <label className="block text-sm font-medium mb-1">
                  Modelo
                </label>
                <input
                  {...field}
                  placeholder="Ex: Corolla"
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.modelo && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.modelo.message}
                  </p>
                )}
              </div>
            )}
          />

          <Controller
            control={control}
            name="ano"
            rules={{
              required: "Este campo é obrigatório",
              min: {
                value: 1960,
                message: "O ano mínimo é 1960",
              },
            }}
            render={({ field }) => (
              <div>
                <label className="block text-sm font-medium mb-1">
                  Ano
                </label>
                <input
                  type="number"
                  value={field.value}
                  onChange={(e) =>
                    field.onChange(Number(e.target.value))
                  }
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.ano && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.ano.message}
                  </p>
                )}
              </div>
            )}
          />

          <Controller
            control={control}
            name="novo"
            render={({ field }) => (
              <div>
                <label className="block text-sm font-medium mb-1">
                  Estado
                </label>
                <select
                  value={field.value ? "true" : "false"}
                  onChange={(e) =>
                    field.onChange(e.target.value === "true")
                  }
                  className="w-full border rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="true">Novo</option>
                  <option value="false">Usado</option>
                </select>
              </div>
            )}
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
          >
            {isSubmitting ? "Salvando..." : "Salvar"}
          </button>
        </form>
      </div>
    </div>
  );
}
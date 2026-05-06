import { Controller, useForm } from "react-hook-form";
import type { CarroRequestSchema } from "../schemas/carroSchema";

export function FormAdicionarCarro() {
  const { control, handleSubmit, reset, formState: {errors} } =
    useForm<CarroRequestSchema>({
        defaultValues: {
            marca: "",
            modelo: "",
            ano: 0,
            novo: false,
        }
    });

    function onSubmit (data: CarroRequestSchema) {
        return console.log("Dados enviados: " + data)
    }

  return (
    <div className="flex flex-col gap-2">
      <h1>Adicione os dados do carro</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Controller
          control={control}
          name="marca"
          rules={{
            minLength: 0,
            required: "Este campo é obrigatório",
          }}
          render={({ field }) => {
            return (
              <div>
                <label>Marca:</label>
                <input
                  {...field}
                  placeholder="Digite a marca do veiculo"
                  onChange={(e) => console.log("Marca: " + e.target.value)}
                />
                {errors.marca?.message && (
                  <p className="text-sm bg-red-500">
                    {errors.marca?.message}
                  </p>
                )}
              </div>
            );
          }}
        />

        <Controller
          control={control}
          name="modelo"
          rules={{
            minLength: {
              message: "Digite no mínimo 2 caracteres",
              value: 2,
            },
            required: {
              message: "Este campo é obrigatório",
              value: true,
            },
          }}
          render={({ field }) => {
            return (
              <div>
                <label>Modelo:</label>
                <input
                  {...field}
                  placeholder="Digite a modelo do veiculo"
                  onChange={(e) => console.log("Modelo: " + e.target.value)}
                />
                {errors.modelo?.message && (
                  <p className="text-sm bg-red-500">
                    {errors.modelo?.message}
                  </p>
                )}
              </div>
            );
          }}
        />

        <Controller
          control={control}
          name="ano"
          rules={{
            min: {
              message: "O ano minímo é 1960",
              value: 1960,
            },
            required: {
              message: "Este campo é obrigatório",
              value: true,
            },
          }}
          render={({ field }) => {
            return (
              <div>
                <label>Ano:</label>
                <input
                  {...field}
                  type="number"
                  placeholder="Digite o ano do veiculo"
                  onChange={(e) => console.log("Ano: " + e.target.value)}
                />
                {errors.ano?.message && (
                  <p className="text-sm bg-red-500">
                    {errors.ano?.message}
                  </p>
                )}
              </div>
            );
          }}
        />

        <Controller
          control={control}
          name="novo"
          rules={{
            required: {
              message: "Este campo é obrigatório",
              value: true,
            },
          }}
          render={() => {
            return (
              <div>
                <label>Novo:</label>
                <input
                  type="checkbox"
                  onChange={(e) => console.log("Novo: " + e.target.value)}
                />
                {errors.novo?.message && (
                  <p className="text-sm bg-red-500">
                    {errors.novo?.message}
                  </p>
                )}
              </div>
            );
          }}
        />

        <button type="submit">Salvar</button>
      </form>
    </div>
  );
}

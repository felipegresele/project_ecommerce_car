import { useForm } from "react-hook-form";
import type {
  CarroRequestSchema,
  CarroResponseSchema,
} from "../../schemas/carroSchema";
import { useEditarCarro } from "../../api/carro";

export interface Props {
  carro: CarroResponseSchema;
  onClose: () => void;
}

export function FormEditarCarro({ carro, onClose }: Props) {
  const { mutate } = useEditarCarro();

  const { register, handleSubmit } = useForm<CarroRequestSchema>({
    defaultValues: {
      marca: carro.marca,
      modelo: carro.modelo,
      ano: carro.ano,
      novo: carro.novo,
    },
  });

  function onSubmit(data: CarroRequestSchema) {
    mutate(
      {
        id: carro.id,
        data,
      },
      {
        onSuccess: () => {
          onClose();
        },
      },
    );
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white w-90 rounded-xl p-6 ">
        <h1>Edição de carro </h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input {...register("marca")} className="w-full p-2 rounded" placeholder="Marca"/>
          <input {...register("modelo")} className="w-full p-2 rounded" placeholder="Modelo"/>
          <input
            {...register("ano")}
            type="number"
            className="w-full p-2 rounded"
            placeholder="Ano"
          />
          <label>Estado:</label>
          <select {...register("novo")}>
            <option value="true">Novo</option>
            <option value="false">Semi novo</option>
          </select>
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-green-500 mt-4 text-white p-2 rounded cursor-pointer"
            >
              Salvar
            </button>

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-400 text-white p-2 rounded mt-4 cursor-pointer"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

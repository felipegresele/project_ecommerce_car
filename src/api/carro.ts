import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import type { CarroRequestSchema } from "../schemas/carroSchema";

export function useListarCarros() {


    return useQuery({
        queryKey: ["carros"],
        queryFn: async () => {
            const response = await api.get("/api/carros")
            //A lib coloca toda a resposta da API no campo data
            return response.data
        }
    })

}

export function useCriarCarro() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: async (novoCarro: CarroRequestSchema) => {
            const response = await api.post("/api/carros", novoCarro);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["carros"]})
        }
    })
}
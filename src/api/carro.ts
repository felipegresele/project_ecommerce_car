import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "./api";
import type { CarroRequestSchema, UpdateCarroParams } from "../schemas/carroSchema";

export function useListarCarros() {


    return useQuery({
        queryKey: ["carros"],
        queryFn: async () => {
            const response = await api.get("/api/carros")
            //A lib coloca toda a resposta da API no campo data
            return response.data
        },
        staleTime: 1000 * 5,
    })

}

export function useCriarCarro() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationKey: ["add-carro"],
        mutationFn: async (novoCarro: CarroRequestSchema) => {
            const response = await api.post("/api/carros", novoCarro);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["carros"]})
        }
    })
}

export function useEditarCarro() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["update-carro"],
        mutationFn: async ({id, data}: UpdateCarroParams) => {
            const response = await api.put(`/api/carros/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["carros"]});
        }
    })
}

export function getCarroId(id: number) {
    return useQuery({
        queryKey: ["get-carro"],
        queryFn: async () => {
            const response = await api.get(`/api/carros/${id}`)
            return response.data
        },
        //Só executa se encontrar id
        enabled: !!id,
    })
}

export function useExcluirCarro() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationKey: ["delete-carro"],
        mutationFn: async (id: number) => {
            const response = await api.delete(`/api/carros/${id}`)
            return response;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["carros"]});
        }
    })
}
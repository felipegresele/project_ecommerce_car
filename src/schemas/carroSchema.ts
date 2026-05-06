
export interface CarroResponseSchema {
    id: string;
    marca: string;
    modelo: string;
    ano: number;
    novo: boolean;
}

export interface CarroRequestSchema {
    marca: string;
    modelo: string;
    ano: number;
    novo: boolean;
}
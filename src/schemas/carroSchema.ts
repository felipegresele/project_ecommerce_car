
export interface CarroResponseSchema {
    id: number;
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

export interface UpdateCarroParams {
    id: number;
    data: CarroRequestSchema;
}

export interface CarroUpdateResponse {
    marca: string;
    modelo: string;
    ano: number;
    novo: boolean;
}
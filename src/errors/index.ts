
export class AppError extends Error {
    constructor(public statusCode: number, message: string) {
        super(message);
        this.name = "AppError";

    }

}

export class NotFoundError extends AppError {
    constructor(recurso: string) {
        super(404, `${recurso} não encontrado`);
        this.name = "NotFoundError";

    }

}


export class ValidationError extends AppError {
    constructor(public erros: string[]) {
        super(400, "Dados inválidos");
        this.name = "ValidationError";

    }

}
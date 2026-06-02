// ============================================================
// 🎯 TAREFA: Crie 3 classes de erro aqui!
// ============================================================
//
// 1. AppError extends Error
//    - constructor(statusCode: number, message: string)
//    - super(message), this.name = "AppError"
//
// 2. NotFoundError extends AppError
//    - constructor(recurso: string)
//    - super(404, `${recurso} não encontrado`)
//
// 3. ValidationError extends AppError
//    - constructor(erros: string[])
//    - super(400, "Dados inválidos")
//    - propriedade pública: erros
//
// Exporte todas!
// ============================================================

// Escreva seu código aqui:

export class AppError extends Error {
    constructor(public statusCode: number, message: string) {
        super(message);
        this.name = "AppError";

    }

}

// 404 — Recurso não encontrado

export class NotFoundError extends AppError {
    constructor(recurso: string) {
        super(404, `${recurso} não encontrado`);
        this.name = "NotFoundError";

    }

}

// 400 — Dados inválidos (com lista de erros)

export class ValidationError extends AppError {
    constructor(public erros: string[]) {
        super(400, "Dados inválidos");
        this.name = "ValidationError";

    }

}
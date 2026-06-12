// ⚠️ ATENÇÃO: Este Model NÃO tem tratamento de erros!
// 🎯 TAREFA: Adicionar throw NotFoundError e throw ValidationError

import { readFile, writeFile } from "fs/promises";
import { Filme, CriarFilmeBody, AtualizarFilmeBody } from "../interfaces";
import { AppError, NotFoundError, ValidationError } from "../errors";

const ARQUIVO = "dados/filmes.json";

async function carregar(): Promise<Filme[]> {
  try { return JSON.parse(await readFile(ARQUIVO, "utf-8")) as Filme[]; }
  catch { await writeFile(ARQUIVO, "[]"); return []; }
}

async function salvar(filmes: Filme[]): Promise<void> {
  await writeFile(ARQUIVO, JSON.stringify(filmes, null, 2));
}

export async function listarTodos(): Promise<Filme[]> {
  return carregar();
}

// ⚠️ Retorna undefined se não encontrar — deveria lançar throw!
export async function buscarPorId(id: number): Promise<Filme>{
  const filme = (await carregar()).find(l => l.id === id);
  if (!filme)
    throw new NotFoundError("Filme");
  return filme;
}

// ⚠️ NÃO valida os dados — deveria lançar ValidationError!
export async function criar(dados: CriarFilmeBody): Promise<Filme> {
  const erros: string[] = []
//Diretório obrigatório
  if (!dados.titulo?.trim()){
    erros.push("Título é obrigatório.");
  }
//Ano de Lançamento
  if (
    dados.anoLancamento < 1895 ||
    dados.anoLancamento > 2026 
  ){
    erros.push("Ano de lançamento de estar entre 1895 e 2026.")
  }
//nota carater
  if (dados.nota < 0 || dados.nota > 10){
    erros.push("Nota de estar entre 0 e 10.");
  }
//Classificação
  const classificacoesValidas = [
    "Livre",
    "10",
    "12",
    "14",
    "16",
    "18"
  ];

  if(!classificacoesValidas.includes(dados.classificacao)){
    erros.push("Classificação inválidas");
  }

  if(erros.length > 0){
    throw new ValidationError(erros);
  }
  const filmes = await carregar();
  const novo: Filme = {
    id: (filmes.at(-1)?.id ?? 0) + 1,
    titulo: dados.titulo,
    diretor: dados.diretor,
    anoLancamento: dados.anoLancamento,
    classificacao: dados.classificacao,
    nota: dados.nota,
  };
  if(!novo)
    throw new NotFoundError("cadastrar");
  filmes.push(novo);
  await salvar(filmes);
  return novo;
}

// ⚠️ Retorna null se não encontrar — deveria lançar throw!
export async function atualizar(id: number, dados: AtualizarFilmeBody): Promise<Filme | null> {
  const filmes = await carregar();
  const i = filmes.findIndex(f => f.id === id);
  if (i === -1) return null;
  filmes[i] = { ...filmes[i], ...dados, id };
  await salvar(filmes);
  return filmes[i];
}

// ⚠️ Retorna null se não encontrar — deveria lançar throw!
export async function remover(id: number): Promise<Filme | null>  {
  const filmes = await carregar();
  const i = filmes.findIndex(f => f.id === id);
  if (i === -1) return null;
  const removido = filmes.splice(i, 1)[0];
  await salvar(filmes);
  return removido;
}

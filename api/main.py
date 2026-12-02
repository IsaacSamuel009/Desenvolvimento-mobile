import os
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from supabase import create_client
from fastapi import FastAPI, HTTPException

# Carrega as variáveis do arquivo .env
load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Credenciais do Supabase não encontradas.")

# Cria a conexão com o Supabase
supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# Inicializa a API
app = FastAPI(
    title="API Biblioteca IFMA",
    description="Sistema de gerenciamento de livros",
    version="1.0.0"
)

# Permitir comunicação com o aplicativo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Modelos de validação dos dados
class Livro(BaseModel):
    titulo: str
    autor: str

class LivroAtualizacao(BaseModel):
    titulo: str | None = None
    autor: str | None = None

# Rota inicial
@app.get("/")
def inicio():
    return {"mensagem": "API da Biblioteca IFMA funcionando!"}

# GET - Listar todos os livros do Supabase
@app.get("/livros")
def listar_livros():
    try:
        resposta = supabase.table("livros").select("*").execute()
        return resposta.data
    except Exception as erro:
        raise HTTPException(status_code=500, detail=str(erro))

# GET - Buscar livro por ID no Supabase
@app.get("/livros/{livro_id}")
def buscar_livro(livro_id: int):
    try:
        resposta = (
            supabase.table("livros")
            .select("*")
            .eq("id", livro_id)
            .execute()
        )

        if not resposta.data:
            raise HTTPException(status_code=404, detail="Livro não encontrado")

        return resposta.data[0]
    except HTTPException:
        raise
    except Exception as erro:
        raise HTTPException(status_code=500, detail=str(erro))

# POST - Cadastrar novo livro no Supabase
@app.post("/livros", status_code=201)
def cadastrar_livro(livro: Livro):
    try:
        resposta = (
            supabase.table("livros")
            .insert({
                "titulo": livro.titulo,
                "autor": livro.autor
            })
            .execute()
        )
        return resposta.data[0]
    except Exception as erro:
        raise HTTPException(status_code=500, detail=str(erro))

# PUT - Atualizar livro completo no Supabase
@app.put("/livros/{livro_id}")
def atualizar_livro(livro_id: int, dados: Livro):
    try:
        resposta = (
            supabase.table("livros")
            .update({
                "titulo": dados.titulo,
                "autor": dados.autor
            })
            .eq("id", livro_id)
            .execute()
        )

        if not resposta.data:
            raise HTTPException(status_code=404, detail="Livro não encontrado")

        return resposta.data[0]
    except HTTPException:
        raise
    except Exception as erro:
        raise HTTPException(status_code=500, detail=str(erro))

# PATCH - Atualizar parcialmente o livro no Supabase
@app.patch("/livros/{livro_id}")
def atualizar_parcial(livro_id: int, dados: LivroAtualizacao):
    try:
        # Pega apenas os campos que foram enviados na requisição
        campos_atualizados = dados.model_dump(exclude_unset=True)

        if not campos_atualizados:
            raise HTTPException(status_code=400, detail="Nenhum campo enviado para atualização")

        resposta = (
            supabase.table("livros")
            .update(campos_atualizados)
            .eq("id", livro_id)
            .execute()
        )

        if not resposta.data:
            raise HTTPException(status_code=404, detail="Livro não encontrado")

        return resposta.data[0]
    except HTTPException:
        raise
    except Exception as erro:
        raise HTTPException(status_code=500, detail=str(erro))

# DELETE - Excluir livro do Supabase
@app.delete("/livros/{livro_id}")
def excluir_livro(livro_id: int):
    try:
        resposta = (
            supabase.table("livros")
            .delete()
            .eq("id", livro_id)
            .execute()
        )

        if not resposta.data:
            raise HTTPException(status_code=404, detail="Livro não encontrado")

        return {"mensagem": "Livro excluído com sucesso"}
    except HTTPException:
        raise
    except Exception as erro:
        raise HTTPException(status_code=500, detail=str(erro))
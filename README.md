# CT Excel — Site (ctexcel.com.br)

Site estático da **CT Excel — Consultoria e Treinamento** (Thiago Romeiro), hospedado no GitHub Pages. Soluções em BI, Power BI, Excel e aplicativos web, com loja e blog.

## Estrutura

```
index.html        Início
solucoes.html     Soluções e consultoria
loja.html         Loja (planilha e curso)
planilha.html     Página da Planilha de Gestão de Vendas
curso.html        Página do curso Excel Produtividade Essencial
blog.html         Lista de artigos (busca e categorias)
post.html         Leitor de artigos (abre os arquivos de posts/)
sobre.html        Sobre
contato.html      Contato (WhatsApp, e-mail e formulário)
assets/           Estilos, scripts, imagens e vídeos
posts/            Artigos do blog (.md) e posts.json
```

Regra importante: o arquivo principal deve se chamar exatamente `index.html`. Se existir um arquivo `CNAME`, não apague (ele liga o domínio).

## Como atualizar o site

1. No GitHub, abra o repositório e clique em **Add file → Upload files**.
2. Arraste o **conteúdo** da pasta do site (arquivos e pastas `assets` e `posts`), não a pasta em si.
3. Escreva uma mensagem e clique em **Commit changes**.
4. Aguarde de 1 a 3 minutos e atualize o site com **Ctrl + F5**.

## Como publicar um artigo no blog

1. Entre na pasta `posts` → **Add file → Create new file**.
2. Nome: `nome-do-artigo.md`. Cole o texto e faça o commit.
3. Abra `posts.json`, clique no lápis e acrescente uma entrada (copie uma existente):

```json
{
  "slug": "nome-do-artigo",
  "title": "Título do artigo",
  "excerpt": "Resumo curto que aparece no card.",
  "cat": "Excel",
  "date": "2026-12-01",
  "read": "5 min",
  "emoji": "📊"
}
```

- `slug` deve ser igual ao nome do arquivo, sem o `.md`.
- `cat` cria o filtro de categoria automaticamente (ex.: Excel, Power BI, Casos, Curiosidades).
- Opcional: `"cover": "assets/imagem.jpg"` para usar uma imagem de capa no lugar do emoji.
- Cuidado com as vírgulas entre as entradas do JSON.

### Formatação do texto (Markdown)

| Escreva | Resultado |
|---|---|
| `## Título` | Subtítulo |
| `**negrito**` / `*itálico*` | Negrito / itálico |
| `- item` | Lista |
| `1. item` | Lista numerada |
| `> frase` | Citação em destaque |
| `[texto](link)` | Link |
| `---` | Linha divisória |

Não coloque o título do artigo no texto: ele vem do `posts.json`.

## Produtos e links de compra

| Produto | Página | Preço | Checkout |
|---|---|---|---|
| Planilha de Gestão de Vendas | `planilha.html` | R$ 97 | https://pay.kiwify.com.br/8XxiDaB |
| Excel Produtividade Essencial | `curso.html` | R$ 149,90 | https://pay.kiwify.com.br/ygrmfU3 |

Para trocar um link ou preço, edite o arquivo da página do produto e o card correspondente em `loja.html`.

## Contato

- WhatsApp: (67) 99801-1909
- E-mail: contato@ctexcel.com.br
- Site: https://ctexcel.com.br

## Domínio (GitHub Pages)

Em **Settings → Pages**, informe `ctexcel.com.br` em *Custom domain* e ative *Enforce HTTPS*. No provedor do domínio, aponte os registros A para `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`, e o `www` por CNAME para `SEU-USUARIO.github.io`.

---

© CT Excel — Consultoria e Treinamento · Thiago Romeiro

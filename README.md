# Projeto Consumo de API Pública

## Rharume Neres Cruz  

## Descrição e Objetivo
Este projeto tem como objetivo consumir a **API JSONPlaceholder**, uma API pública que simula um banco de dados online com posts, comentários e usuários.  
O sistema permite **listar, criar e deletar posts** por meio de páginas HTML interativas utilizando requisições AJAX (fetch).

## Tecnologias Utilizadas
- HTML5
- CSS3
- JavaScript (Fetch API)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - API pública utilizada

## Estrutura do Projeto
- `index.html` → Página inicial que lista posts da API  
- `create.html` → Página para criar novos posts (requisição POST)  
- `delete.html` → Página para deletar posts existentes (requisição DELETE)  

## Exemplos de Requisições

| Página        | Tipo de Requisição | Endpoint                   |
|---------------|--------------------|----------------------------|
| index.html    | GET                | /posts                     |
| create.html   | POST               | /posts                     |
| delete.html   | DELETE             | /posts/{id}                |

## Imagens
As imagens podem ser carregadas de APIs externas (ex.: https://picsum.photos/) para ilustrar os posts.

## Créditos e Referências
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/)
- [MDN Web Docs - Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API)
- [Public APIs List](https://github.com/public-apis/public-apis)

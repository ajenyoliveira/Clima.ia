
# Clima.ia — Previsão do Tempo com IA

Aplicação web de previsão do tempo que utiliza inteligência artificial para sugerir roupas com base nas condições climáticas atuais.



## Funcionalidades

* Busca de clima por nome de cidade
* Reconhecimento de voz para busca
* Exibição de temperatura, sensação térmica, umidade e vento
* Sugestão de roupa gerada por IA
* Layout responsivo para mobile e desktop



## Tecnologias Utilizadas

* HTML5, CSS3 e JavaScript (frontend)
* Node.js com Express (backend)
* OpenWeatherMap API (dados de clima em tempo real)
* Groq API com LLaMA 3 (geração de sugestões)
* Web Speech API (reconhecimento de voz no navegador)



## Como rodar o projeto

### Pré-requisitos

* Node.js instalado
* Chave da OpenWeatherMap API
* Chave da Groq API

### Passos

1. Clone o repositório

```bash
git clone https://github.com/ajenyoliveira/Previs-o-do-tempo--ia.git
cd Previs-o-do-tempo--ia
```

2. Instale as dependências

```bash
npm install
```

3. Crie um arquivo `.env` na raiz do projeto com sua chave:

```
GROQ_API_KEY=sua_chave_aqui
```

4. Inicie o servidor

```bash
node server.js
```

5. Acesse no navegador

```
http://localhost:3000
```

---

## Estrutura do Projeto

```
clima-ia/
├── index.html
├── styles.css
├── scripts.js
├── server.js
├── .env
├── .gitignore
└── package.json
```

---

## Segurança

A chave da API fica armazenada no arquivo `.env` e não é exposta no frontend. A comunicação com a IA acontece apenas pelo backend.

---

## Autor

Jenyffer Oliveira
[https://github.com/ajenyoliveira](https://github.com/ajenyoliveira)

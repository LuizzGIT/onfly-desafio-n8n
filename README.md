# Custom n8n Node: True Random Number Generator

Este repositório contém o código-fonte de um conector para a plataforma de automação n8n, desenvolvido como parte de um desafio técnico para a Onfly.

O conector, chamado **Random**, utiliza a API pública do **Random.org** para gerar números inteiros verdadeiramente aleatórios a partir de um valor mínimo e máximo especificado pelo usuário.

## Funcionalidades

- **Node:** `Random`
- **Operação:** `True Random Number Generator`
- **Inputs:**
    - `Min`: O valor mínimo inteiro para a geração do número.
    - `Max`: O valor máximo inteiro para a geração do número.
- **Output:** Adiciona uma chave `randomNumber` com o número gerado ao item do n8n.

## Pré-requisitos

- [Docker](https://www.docker.com/get-started) & [Docker Compose](https://docs.docker.com/compose/install/)
- [Node.js](https://nodejs.org/) (v16 ou superior)
- [Git](https://git-scm.com/)

## Como Instalar e Executar Localmente

Siga os passos abaixo para configurar e rodar o ambiente n8n com o conector customizado.

### 1. Clone o Repositório

```bash
git clone https://github.com/LuizzGIT/onfly-desafio-n8n
cd onfly-desafio-n8n
```

### 2. Compile o Conector

O conector precisa ser compilado de TypeScript para JavaScript para que o n8n possa executá-lo.

```bash
# Navegue até a pasta correta que contém o package.json
cd custom-nodes/n8n-nodes-random/src

# Instale as dependências de desenvolvimento
npm install

# Compile o código TypeScript
npm run build
```
Após a compilação, uma pasta "dist" será criada tendo o código JavaScript final.

### 3. Execute o Ambiente com Docker Compose

Volte para a raiz do projeto e inicie os containers do n8n e do PostgreSQL.

```bash
# Volte para a pasta raiz do projeto
cd ../../..

# Inicie os serviços em modo detached
docker-compose up -d
```

O n8n estará disponível no navegador no endereço `http://localhost:5678`.

Na primeira vez que acessar será necessário criar uma conta para o seu ambiente local.

### 4. Teste o Conector no n8n

1.  Acesse `http://localhost:5678`.
2.  Crie um novo workflow.
3.  Clique no `+` para adicionar um novo node.
4.  Na barra de busca, digite "**Random**".
5.  O conector customizado deverá aparecer pronto para ser usado.


Um projeto técnico de Luiz Henrique Magalhães para o projeto da Onfly

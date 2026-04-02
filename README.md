# Petize - GitHub Search Test 🚀

Este projeto foi desenvolvido como parte do processo seletivo para a vaga de Estágio em Desenvolvimento na **Petize**. A aplicação consiste em um buscador de perfis do GitHub que consome a API oficial da plataforma, exibindo informações detalhadas de usuários e seus repositórios com carregamento dinâmico e suporte a múltiplos idiomas.

## 📋 Funcionalidades

* 🔍 **Busca com Autocomplete:** Sugestões de usuários em tempo real conforme a digitação.
* 👤 **Perfil Detalhado:** Exibição de bio, seguidores, seguindo, empresa, localização e redes sociais.
* 📱 **Ações Inteligentes:** Botão de contato dinâmico e links externos para localização no Google Maps.
* 🔄 **Lista de Repositórios:** Exibição de metadados com carregamento incremental utilizando **Intersection Observer** (Scroll Infinito).
* 🌐 **Internacionalização (i18n):** Suporte completo para Português (PT) e Inglês (EN), incluindo tradução de datas e termos.
* ⚡ **Navegação SPA:** Roteamento fluido entre a tela de busca e perfil, com retorno à home ao clicar no logo.

## 🛠️ Tecnologias Utilizadas

* **React** (com TypeScript)
* **Chakra UI** (Interface e Estilização)
* **React Router Dom** (Navegação)
* **i18next** (Tradução e Localização)
* **Axios** (Consumo de API)
* **Framer Motion** (Animações de UI)
* **Lucide React** (Ícones)

## 🏗️ Arquitetura e Padrões

O projeto foi construído seguindo rigorosos padrões de qualidade:

* **SOLID & Clean Architecture:** Componentes desacoplados e lógica de negócios separada da interface.
* **DDD (Domain-Driven Design):** Estrutura de pastas organizada de forma semântica.
* **TDD (Test-Driven Development):** Código estruturado para facilitar a implementação de testes.
* **Componentização:** UI modular para garantir consistência e facilidade de manutenção.

## 🚀 Como Rodar o Projeto

### Pré-requisitos

* Node.js instalado (versão 18 ou superior)
* Gerenciador de pacotes (NPM ou Yarn)

### Instalação

1. **Clone o repositório:**

```bash
git clone https://github.com/seu-usuario/petize-github-search.git
```

2. **Acesse a pasta do projeto:**

```bash
cd petize-github-search
```

3. **Instale as dependências:**

```bash
npm install
```

4. **Inicie o servidor de desenvolvimento:**

```bash
npm run dev
```

A aplicação estará disponível em: http://localhost:5173

## 🔑 Como conseguir o GitHub Token (Opcional)

A API pública do GitHub possui um limite de 60 requisições por hora para usuários não autenticados. Para evitar limites durante a avaliação técnica, recomenda-se configurar um Personal Access Token (PAT).

1. Vá para **GitHub Settings > Personal access tokens (classic)**  
2. Clique em **Generate new token (classic)**  
3. Defina um nome e selecione o escopo **repo**  
4. Copie o token gerado  

5. Na raiz do projeto, crie um arquivo `.env` e adicione:

```env
VITE_GITHUB_TOKEN=seu_token_aqui
```

## 📦 Deploy na Vercel

O projeto conta com um arquivo `vercel.json` na raiz para garantir que o roteamento do React Router funcione corretamente em produção:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

---

Desenvolvido com foco em excelência técnica para o teste de estágio da Petize.
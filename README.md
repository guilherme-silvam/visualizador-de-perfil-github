# Visualizador de Perfil do GitHub

Este é um projeto simples de front-end que permite a qualquer pessoa visualizar perfis do GitHub de forma rápida e fácil. A aplicação consome a API do GitHub para buscar e exibir informações detalhadas do usuário, incluindo seus repositórios recentes.

## ✨ Funcionalidades

- **Busca de Usuário**: Encontre qualquer usuário do GitHub pelo seu nome de usuário.
- **Visualização de Perfil**: Veja informações essenciais como avatar, nome, bio, número de seguidores, quantos usuários segue e a quantidade de repositórios públicos.
- **Listagem de Repositórios**: Explore os 10 repositórios mais recentes do usuário, com links diretos para eles.
- **Estatísticas do Repositório**: Cada repositório listado exibe o número de estrelas, forks, observadores e a linguagem de programação principal.
- **Design Responsivo**: A interface se adapta a diferentes tamanhos de tela, de desktops a dispositivos móveis.

## 🚀 Tecnologias Utilizadas

- **HTML5**: Para a estrutura semântica da página.
- **CSS3**: Para estilização, animações e responsividade.
- **JavaScript (ES6 Modules)**: Para a lógica da aplicação, incluindo a manipulação do DOM e a comunicação com a API.
- **Devicon**: Para o ícone do GitHub.

## ⚙️ Como Usar

Como este é um projeto puramente de front-end, não há necessidade de instalação de dependências ou de um servidor.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/codigo-inicial-visualizador-perfil-github.git
    ```
2.  **Abra o arquivo `index.html`:**
    Navegue até a pasta do projeto e abra o arquivo `index.html` no seu navegador de preferência.

Pronto! Agora é só digitar um nome de usuário do GitHub e clicar em "Buscar".

## 📂 Estrutura do Projeto

```
/
├── index.html               # Arquivo principal da aplicação
├── README.md                # Este arquivo
└── src/
    ├── css/
    │   ├── animations.css   # Animações
    │   ├── reset.css        # Reset de estilos padrão do navegador
    │   ├── responsive.css   # Estilos para responsividade
    │   └── styles.css       # Estilos principais
    └── JS/
        ├── index.js         # Script principal que orquestra a aplicação
        └── modules/
            ├── api.js       # Módulo para chamadas à API do GitHub
            └── ui.js        # Módulo para renderizar os dados na interface
```

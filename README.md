# 🎧 EchoEASE

> *"Relax, Study, and Vibe with Authenticity"*

O **EchoEASE** é uma aplicação web interativa e imersiva dedicada à exploração e aquisição de faixas de música *Lofi* e sons relaxantes da natureza. Desenvolvido com foco em design visual atrativo, o projeto conta com efeitos de rolagem (*Parallax*), reprodução de áudio ambiente e uma estrutura completa de navegação e gestão de utilizadores.

---

## ✨ Funcionalidades Principais

* **Efeito Parallax Interativo:** Cenários dinâmicos compostos por múltiplas camadas visuais (céu, lua, cidade, comboio em movimento, deserto e cascata) que reagem à navegação do utilizador.
* **Áudio Ambiente Integrado:** Reprodução automática de música *Lofi* (`lofimusic.mp3`) para proporcionar uma experiência imersiva desde o primeiro acesso.
* **Catálogo de Produtos:** Secção dedicada à apresentação de pacotes musicais (*Sound of Lofi*, *Relaxing vibe*, *Sound of Nature*) com preços e opções de compra.
* **Autenticação e Registo:** Páginas dedicadas para registo de novos utilizadores (`register.html`) e início de sessão (`login.html`).
* **Dados de Visitantes & Sobre:** Secções informativas (`About.html`) e visualização de métricas/dados de visitantes (`visitors_data.html`).

---

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica das páginas e integração de multimédia.
* **CSS3:** Estilização personalizada (`Styles/styleMain.css`), layouts responsivos e posicionamento de camadas para o efeito *Parallax*.
* **JavaScript (Vanilla):** Controlo das animações de scroll e interatividade da interface (`JS/scriptMain.js`).
* **Boxicons:** Biblioteca de ícones vetoriais leves.

---

## 📁 Estrutura do Projeto

```text
EchoEASE/
├── index.html              # Página principal (Home, Parallax, Sobre e Produtos)
├── About.html              # Página detalhada sobre o projeto
├── login.html              # Página de início de sessão
├── register.html           # Página de registo de utilizador
├── visitors_data.html      # Página de dados/estatísticas de visitantes
├── Styles/
│   └── styleMain.css       # Folha de estilos principal
├── JS/
│   └── scriptMain.js       # Lógica de animações e interatividade
├── Images/
│   ├── Home-Images/        # Camadas gráficas da secção inicial (céu, lua, cidade, comboio, etc.)
│   └── About-Images/       # Camadas gráficas da secção Sobre (cascata, deserto, etc.)
├── products/               # Imagens dos pacotes musicais (.webp)
└── music/
    └── lofimusic.mp3       # Faixa de áudio ambiente
```

---

## 🚀 Como Executar o Projeto

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/detiuaveiro/infor2024-ap--infor2024-ap-g42.git](https://github.com/JosueSantoss/EchoEASE.git
   ```
2. **Aceder à pasta do projeto:**
   ```bash
   cd echoEASE
   ```
3. **Abrir no navegador:**
   * Basta abrir o ficheiro `index.html` diretamente no seu navegador web preferido, ou utilizar uma extensão como o **Live Server** (no VS Code) para uma melhor experiência de desenvolvimento e carregamento de áudio/scripts.

---

## 🎓 Contexto Académico

Projeto desenvolvido no âmbito das atividades práticas do **Departamento de Eletrónica, Telecomunicações e Informática (DETI)** da **Universidade de Aveiro** (Repositório: `infor2024-ap-g42`).

---

© 2025 **EchoEASE** — Todos os direitos reservados.

# NEXUS MARKETING INTELLIGENCE PANEL

> Painel Interativo de Prompts · Marketing Digital × IA

![Status](https://img.shields.io/badge/status-active-00e5ff?style=flat-square)
![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Painel interativo com **80+ prompts profissionais** organizados em 10 seções temáticas sobre Marketing Digital e Inteligência Artificial. Interface cyberpunk, sem dependências externas de JavaScript — apenas HTML, CSS e JS puro.

---

## 📁 Estrutura do Projeto

```
nexus-marketing-panel/
├── index.html      # Estrutura HTML — marcação e conteúdo
├── styles.css      # Estilo visual — tema cyberpunk NEXUS
├── app.js          # Lógica interativa — navegação, clipboard, builders
└── README.md       # Este arquivo
```

---

## 🚀 Como Usar

### Localmente
Basta abrir `index.html` em qualquer navegador moderno — nenhuma instalação necessária.

```bash
# Clone o repositório
git clone https://github.com/SEU_USUARIO/nexus-marketing-panel.git

# Abra no navegador
open nexus-marketing-panel/index.html
# ou no Windows:
start nexus-marketing-panel/index.html
```

### GitHub Pages
1. Faça o push para um repositório público no GitHub
2. Acesse **Settings → Pages → Source → main branch → / (root)**
3. O painel ficará disponível em `https://seu-usuario.github.io/nexus-marketing-panel/`

---

## 📋 Seções de Conteúdo

| # | Seção | Prompts |
|---|-------|---------|
| 01 | Últimas Tendências & Inovações | 6 + Builder |
| 02 | Criação de Ideias & Conceitos | 6 |
| 03 | Marketing & Conteúdo via IA | 6 |
| 04 | AI Agency — Organização & Processos | 6 |
| 05 | Criadores Digitais + IA | 6 |
| 06 | Redação Publicitária & Copywriting | 6 |
| 07 | Agentes de IA, Agentic Web & ROI | 6 |
| 08 | Marketing & Conteúdo via Claude AI | 6 |
| 09 | Construindo Negócios com IA | 6 |
| 10 | Recursos de Aprendizado | 30 recursos + Builder |

---

## ✨ Funcionalidades

- **Navegação por abas** — 10 seções com cores de destaque únicas
- **Copiar com 1 clique** — cada prompt tem botão de clipboard com feedback visual
- **Prompt Builder interativo** — chips selecionáveis geram prompts personalizados (Seções 1 e 10)
- **Animações CSS** — transições suaves sem biblioteca externa
- **Totalmente responsivo** — funciona em mobile, tablet e desktop

---

## 🎨 Identidade Visual

| Token | Valor | Uso |
|-------|-------|-----|
| `--accent1` | `#00e5ff` | Cyan — seções 1, 8 |
| `--accent2` | `#ff3d6b` | Rosa-vermelho — seções 2, 9 |
| `--accent3` | `#a8ff3e` | Verde-neon — seções 3, 10 |
| `--accent4` | `#ffa500` | Laranja — seção 4 |
| `--accent5` | `#b347ff` | Roxo — seção 5 |
| `--bg`      | `#040609` | Fundo principal |
| `--card`    | `#0a1018` | Superfície de cards |

**Tipografia:** Bebas Neue (display) · Space Mono (mono/labels) · DM Sans (corpo)

---

## 🌐 Dependências Externas

Apenas fontes do Google Fonts (carregadas via CDN — requer conexão para a tipografia completa, mas o layout funciona sem ela).

```html
<!-- Em index.html, linha 8-9 -->
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue
            &family=Space+Mono:ital,wght@0,400;0,700;1,400
            &family=DM+Sans:wght@300;400;500;600&display=swap"
      rel="stylesheet">
```

---

## 🗂️ Parte do Ecossistema NEXUS

Este painel integra a biblioteca de ferramentas interativas de aprendizado e produção:

- **NEXUS SCRIPT** — Gerador de roteiros sci-fi com Claude API
- **NEXUS GRID / STREAM CONTROL** — Gestão de streaming e grade de programação
- **NEXUS PROMPT VAULT** — Vault multi-domínio de prompts
- **STUDIO PRO** — Painel cognitivo de produção audiovisual (17 estágios)
- **CINEFRAME AI** — Construtor de prompts cinematográficos (26 módulos)

---

## 📄 Licença

MIT License — livre para uso, modificação e distribuição.

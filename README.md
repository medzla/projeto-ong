# 🏡 Sítio de Convivência e Cuidado de Idosos | Plataforma Front-end Institucional

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

> Plataforma web institucional acessível, responsiva e sem dependências externas de frameworks, desenvolvida para apresentar e apoiar o funcionamento de uma ONG de acolhimento, cuidado e convivência comunitária de pessoas idosas em um sítio.

---

## 📖 Propósito e Funcionamento da ONG

A plataforma foi estruturada para refletir fielmente a rotina e a organização do sítio:

* **Acolhimento e Estrutura Física:**
  * **Quartos individuais** que preservam o descanso, a privacidade e a autonomia de cada pessoa idosa.
  * **Banheiros, área de lazer e cozinha compartilhados**, promovendo refeições em conjunto, vínculos afetivos e convivência comunitária diária.
* **Participação Leve e Opcional dos Residentes:**
  * Pessoas idosas sem problema de locomoção podem colaborar voluntariamente em atividades leves e seguras ao ar livre — na **horta**, no **pomar**, em **pequenas atividades externas** e na **alimentação dos animais**, sempre respeitando os limites e o bem-estar individual.
* **Voluntariado e Horas Complementares na Área da Saúde:**
  * Inscrição aberta para **enfermeiros(as)** e **cuidadores(as) sociais** interessados em atuar como voluntários.
  * Espaço dedicado a **estudantes da área da saúde** que precisem cumprir estágio ou atividades práticas, com disponibilização de **certificado de horas complementares** conforme normas, frequência e acompanhamento da instituição.
* **Sustentação Financeira:**
  * Mantida por **doações financeiras de familiares** dos residentes e por **repasses públicos da Prefeitura e do Estado**.

---

## 🗂️ Páginas e Funcionalidades

### 1. `index.html` — Página Inicial Institucional
* **Apresentação e Estrutura do Sítio:** Seções semânticas apresentando o acolhimento em quartos individuais, espaços compartilhados e participação leve dos residentes ao ar livre.
* **Pilares de Funcionamento (`#estrutura`):** Indicadores qualitativos de estrutura, convivência, atividades opcionais e horas complementares (sem dados ou métricas fictícias).
* **Destaques das Frentes (`#projetos-destaque`):** Cards interativos conectados ao modal acessível de detalhes (`#projectDetailModal`).
* **Sustentação Financeira e Simulador de Apoio (`#doar`):** Explica as duas fontes de manutenção (doações de familiares e repasses da Prefeitura e do Estado) e oferece um simulador livre por frente de apoio sem inventar valores oficiais ou dados bancários.

### 2. `projetos.html` — Frentes de Atuação e Rotinas do Sítio
* **Filtros em Tempo Real por Categoria** (incluindo suporte ao parâmetro de URL `?cat=` vindo do menu dropdown e feedback para leitores de tela via `aria-live`):
  * *Todas as Frentes*
  * *Convivência e Moradia* (`convivencia`)
  * *Horta, Pomar e Animais* (`horta-animais`)
  * *Saúde e Cuidado* (`saude`)
  * *Apoio e Transparência* (`apoio`)
* **Modais Individuais:** Cada um dos 6 cards abre seu próprio detalhamento via `data-project` em `js/projects.js`.

### 3. `cadastro.html` — Inscrição de Voluntários e Estudantes da Saúde
* **Agrupamento Lógico em 4 `<fieldset>`:**
  1. **Dados Pessoais & Identificação:** Nome completo, CPF, data de nascimento, e-mail e celular/WhatsApp.
  2. **Endereço Residencial:** CEP com preenchimento automático via API pública **ViaCEP**, número, logradouro, complemento, bairro, cidade e UF.
  3. **Perfil de Atuação, Formação & Disponibilidade:**
     * Seleção de perfil (*Enfermeiro(a)*, *Cuidador(a) Social*, *Estudante da Área da Saúde* ou *Apoio à Convivência*).
     * **Campos condicionais automáticos:**
       * Para **Enfermeiros(as)**: campo de registro profissional (ex.: COREN) e experiência com saúde do idoso.
       * Para **Estudantes da Área da Saúde**: instituição de ensino, semestre/período atual, carga horária pretendida e opção de **solicitação de certificado de horas complementares**.
     * `<datalist>` com cursos e ocupações da área da saúde e cuidado social, cards acessíveis de frentes de interesse, slider `type="range"` com `<output>` para horas semanais e envio opcional de currículo ou comprovante de matrícula (validação de até 5MB).
  4. **Termos e Compromisso Social:** Aceite explícito da **Lei Federal nº 9.608/1998 (Lei do Voluntariado)** e consentimento conforme a **LGPD (Lei nº 13.709/2018)**.
* **Máscaras e Validações em JavaScript Puro:** Formatação dinâmica de CPF, telefone e CEP (`js/masks.js`), validação algorítmica dos dígitos verificadores do CPF, validação de telefone/e-mail, foco acessível em erros e notificações *Toast* (`js/validation.js`).

---

## 📂 Arquitetura de Pastas e Arquivos

```text
projeto-ong/
├── index.html              # Página inicial institucional e simulador de apoio
├── projetos.html           # Frentes de atuação e rotinas do sítio com filtros e modais
├── cadastro.html           # Formulário de inscrição para voluntários e estudantes da saúde
├── README.md               # Documentação técnica e guia de pendências reais
├── .gitignore              # Filtro de arquivos de sistema e logs
├── css/
│   ├── style.css           # Design System global, tokens light/dark, header, footer, alertas e toasts
│   ├── pages.css           # Estilos de seções, cards, sustentação financeira e formulário condicional
│   └── responsive.css      # Responsividade, tipografia fluida e drawer/accordion mobile
├── js/
│   ├── main.js             # Tema claro/escuro, menu mobile, dropdowns, modais acessíveis e toasts
│   ├── masks.js            # Máscaras em tempo real para CPF, CEP e Telefone
│   ├── validation.js       # Validação de CPF/e-mail/telefone, ViaCEP e campos condicionais por perfil
│   └── projects.js         # Filtros por categoria (?cat=), catálogo de modais e simulador de apoio
└── assets/
    └── images/             # Imagens temporárias a substituir por fotos reais do sítio
```

---

## 🖼️ Imagens em `assets/images/` que Precisam Ser Substituídas ou Geradas

As imagens atualmente presentes no repositório pertencem ao tema anterior do projeto e foram mantidas apenas temporariamente para evitar links quebrados (`404`). Recomenda-se substituí-las por fotografias reais autorizadas (com consentimento de imagem) ou ilustrações compatíveis com a ONG:

| Arquivo Atual | Conteúdo Atual (Incompatível) | O que Deve Retratar na Nova Versão | Onde é Utilizada |
| :--- | :--- | :--- | :--- |
| `assets/images/hero.jpg` | Voluntários jovens em horta com texto em inglês (*Oak Street Institute*) | Vista acolhedora do sítio, área verde e convivência tranquila de idosos e equipe | Hero da `index.html`, cards de áreas compartilhadas e animais |
| `assets/images/project-educacao.jpg` | Biblioteca comunitária infantil (*Ler é Sonhar*) | Quartos individuais aconchegantes e/ou sala de estar e cozinha compartilhadas | Card de *Convivência e Moradia* (`index.html`, `projetos.html`, `js/projects.js`) |
| `assets/images/project-meio-ambiente.jpg` | Plantio de reflorestamento em encosta | Residentes participando de forma leve e segura na horta, no pomar ou com os animais do sítio | Card de *Horta, Pomar e Animais* e *Apoio e Transparência* |
| `assets/images/project-tecnologia.jpg` | Laboratório de programação para jovens | Enfermeiros(as), cuidadores(as) sociais ou estudantes da saúde acompanhando residentes | Card de *Saúde e Cuidado* (`index.html`, `projetos.html`, `js/projects.js`) |
| `assets/images/screenshots/*.png` (8 arquivos) | Capturas antigas do layout anterior (*Instituto Esperança Viva*) | Regerar capturas desktop e mobile após inserir as novas fotos e dados oficiais | Documentação / comprovação visual |

> **Dica:** Ao adicionar as fotos reais, você pode substituir os arquivos mantendo os nomes ou adotar nomes semânticos (como `sitio-hero.jpg`, `quartos-convivencia.jpg`, `horta-pomar-animais.jpg`, `saude-cuidadores.jpg`) atualizando os caminhos em `index.html`, `projetos.html` e `js/projects.js`.

---

## 📋 Dados Institucionais Pendentes (A Preencher pela ONG)

Para evitar a criação de informações fictícias, os itens abaixo estão marcados com placeholders claros na interface e devem ser substituídos pelos dados reais antes da publicação oficial:

* **Nome oficial / Razão social da ONG** e **CNPJ** (rodapé e metadados `<title>` / OpenGraph).
* **Endereço completo do sítio**, **telefone / WhatsApp**, **e-mail institucional** e **horário de visitas**.
* **Chave PIX oficial**, **QR Code oficial** e/ou dados bancários para doações de familiares (`index.html` e `js/projects.js`).
* **Links de transparência** (prestação de contas, termos de repasses da Prefeitura e do Estado, regulamento interno de estágio/horas complementares).
* **Integração de back-end** para recebimento real dos cadastros enviados em `cadastro.html` (atualmente a submissão realiza validação completa no front-end e confirmação simulada).

---

## ⚡ Como Executar Localmente

Por utilizar apenas HTML5, CSS3 e JavaScript ES6+ nativos, o projeto não requer instalação de dependências:

1. Abra o arquivo `index.html` diretamente no navegador, **ou**
2. Sirva a pasta raiz com um servidor HTTP local (como *Live Server* no VS Code ou Node.js/Python) para testar a navegação entre páginas e a consulta de CEP via ViaCEP.

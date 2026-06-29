markdown
# 🤖 Missão IA: Funções

Projeto (https://musical-lamp-r4wvj5xv4r9x2x55-5500.app.github.dev/)


Uma aplicação web interativa que transforma o aprendizado de funções JavaScript em uma **missão de treinamento de Inteligência Artificial**. O usuário assume o papel de um recruta que deve completar desafios de programação, ajudando uma IA a classificar sentimentos, filtrar dados, calcular precisão e gerar respostas inteligentes.

---

## ✨ Funcionalidades Principais

- 🎯 **4 missões temáticas** com dificuldade progressiva (Fácil, Médio, Difícil)
- ✍️ **Editor de código integrado** com suporte a tabulação
- 🧪 **Testes automatizados** que validam a função em tempo real
- 🤖 **Console de IA** com feedback contextual (sucesso, erro, dicas)
- 📊 **Sistema de progresso** com XP, níveis e barra de progresso
- 💾 **Salvamento automático** no `localStorage` (código e conquistas persistem)
- ⌨️ **Atalho de teclado** (`Ctrl+Enter`) para executar testes rapidamente
- 🏆 **Toast de conquista** ao completar cada missão
- 🌙 **Design dark futurista** responsivo para desktop e mobile

---

## 🎯 Missões Disponíveis

| # | Missão | Função | Dificuldade | XP |
|---|--------|--------|:-----------:|:--:|
| 1 | Classificação de Sentimento | `classifySentiment(text)` | 🟢 Fácil | 100 |
| 2 | Filtro de Dados Inteligente | `filterData(data, threshold)` | 🟡 Médio | 150 |
| 3 | Calculadora de Precisão | `calculateAccuracy(predictions, actual)` | 🟡 Médio | 150 |
| 4 | Gerador de Respostas IA | `generateResponse(input)` | 🔴 Difícil | 200 |

---

## 🚀 Como Executar

1. **Baixe os três arquivos** (`index.html`, `style.css`, `script.js`) e coloque-os na mesma pasta.
2. Abra o `index.html` em qualquer navegador moderno (Chrome, Firefox, Edge).
3. Na barra lateral, **clique em uma missão** para carregá-la no editor.
4. Escreva o código da função (ou use o template inicial).
5. Pressione **Executar Missão** (ou `Ctrl+Enter`).
6. Acompanhe os resultados no console da IA e acumule XP!

> ⚠️ Os arquivos devem permanecer juntos. O progresso é salvo automaticamente no navegador.

---

## 📁 Estrutura do Projeto
missao-ia-funcoes/
├── index.html # Interface da aplicação
├── style.css # Estilos e tema escuro
└── script.js # Lógica das missões, testes e sistema de progresso

text

---

## 🛠️ Tecnologias Utilizadas

- **HTML5**: estrutura semântica
- **CSS3**: variáveis, flexbox, grid, animações e design responsivo
- **JavaScript (ES6+)**: manipulação do DOM, `Function()` constructor para avaliação segura do código do usuário, `localStorage` para persistência

---

## 📦 Armazenamento Local

O progresso é salvo automaticamente nas seguintes chaves do `localStorage`:

- `ai_missions` → missões concluídas
- `ai_xp` → experiência total
- `ai_codes` → código salvo de cada missão

**Para resetar o progresso**, abra o console do navegador (F12) e execute:
```javascript
localStorage.clear();
location.reload();
🧪 Soluções de Exemplo
<details> <summary>Missão 1 – Classificação de Sentimento</summary>
javascript
function classifySentiment(text) {
  const lower = text.toLowerCase();
  const positive = ['love','amazing','great','happy','joy','wonderful','excellent','good','fantastic'];
  const negative = ['terrible','horrible','bad','hate','awful','worst','disgusting','sad','angry'];

  for (let word of positive) if (lower.includes(word)) return 'positive';
  for (let word of negative) if (lower.includes(word)) return 'negative';
  return 'neutral';
}
</details><details> <summary>Missão 2 – Filtro de Dados Inteligente</summary>
javascript
function filterData(data, threshold) {
  return data.filter(num => num >= threshold);
}
</details><details> <summary>Missão 3 – Calculadora de Precisão</summary>
javascript
function calculateAccuracy(predictions, actual) {
  let correct = 0;
  for (let i = 0; i < predictions.length; i++) {
    if (predictions[i] === actual[i]) correct++;
  }
  return Math.round((correct / predictions.length) * 100);
}
</details><details> <summary>Missão 4 – Gerador de Respostas IA</summary>
javascript
function generateResponse(input) {
  const lower = input.toLowerCase();
  if (lower.includes('hello') || lower.includes('hi')) return 'Olá! Como posso ajudar?';
  if (lower.includes('?')) return 'Estou pesquisando sua pergunta...';
  if (lower.includes('help') || lower.includes('ajuda')) return 'Claro! Estou aqui para ajudar.';
  return 'Desculpe, não entendi. Pode reformular?';
}
</details>
📱 Preview
https://screenshot.png
Adicione uma imagem do projeto em execução

🤝 Contribuindo
Contribuições são bem‑vindas! Abra uma issue ou envie um pull request com melhorias, novas missões ou correções.

📄 Licença
MIT © 2024 – Consulte o arquivo LICENSE.

Divirta‑se codando e ajudando a IA a evoluir! 🧠✨

text

Basta copiar e salvar como `README.md` na pasta do projeto. Ele contém tudo que é necessário para documentar sua aplicação de forma clara e profissional.
(function() {
    // Missões
    const missions = [
        {
            id: 1,
            name: 'Classificação de Sentimento',
            difficulty: 'easy',
            icon: '🔍',
            description: 'Analise um texto e retorne "positive", "negative" ou "neutral" baseado em palavras-chave.',
            signature: 'classifySentiment(text) → string',
            functionName: 'classifySentiment',
            template:
`function classifySentiment(text) {
  const lower = text.toLowerCase();
  // Palavras positivas: love, amazing, great, happy, joy, wonderful, excellent, good, fantastic
  // Palavras negativas: terrible, horrible, bad, hate, awful, worst, disgusting, sad, angry

  // SEU CÓDIGO AQUI

}`,
            testCases: [
                { input: ['I love this amazing product'], expected: 'positive' },
                { input: ['This is terrible and horrible'], expected: 'negative' },
                { input: ['The weather is okay today'], expected: 'neutral' },
                { input: ['I am very happy and joyful'], expected: 'positive' },
                { input: ['I hate this bad experience'], expected: 'negative' }
            ],
            xpReward: 100,
            hint: 'Use .toLowerCase() e depois .includes() para verificar palavras positivas ou negativas.'
        },
        {
            id: 2,
            name: 'Filtro de Dados Inteligente',
            difficulty: 'medium',
            icon: '📊',
            description: 'Filtre um array de números retornando apenas os valores iguais ou acima de um limiar (threshold).',
            signature: 'filterData(data, threshold) → array',
            functionName: 'filterData',
            template:
`function filterData(data, threshold) {
  // Retorne um novo array apenas com números >= threshold
  // SEU CÓDIGO AQUI

}`,
            testCases: [
                { input: [[1,2,3,4,5], 3], expected: [3,4,5] },
                { input: [[10,20,30], 25], expected: [30] },
                { input: [[5,5,5], 5], expected: [5,5,5] },
                { input: [[1,2,3], 10], expected: [] },
                { input: [[100,200,150,50], 120], expected: [200,150] }
            ],
            xpReward: 150,
            hint: 'Use o método .filter() no array: data.filter(num => num >= threshold).'
        },
        {
            id: 3,
            name: 'Calculadora de Precisão',
            difficulty: 'medium',
            icon: '🎯',
            description: 'Compare dois arrays (previsões e valores reais) e retorne a porcentagem de acertos (0-100).',
            signature: 'calculateAccuracy(predictions, actual) → número',
            functionName: 'calculateAccuracy',
            template:
`function calculateAccuracy(predictions, actual) {
  // Conte quantos elementos são iguais nas mesmas posições
  // Retorne (acertos / total) * 100
  // SEU CÓDIGO AQUI

}`,
            testCases: [
                { input: [[1,0,1,1],[1,0,1,0]], expected: 75 },
                { input: [[1,1,1],[1,1,1]], expected: 100 },
                { input: [[0,0,0],[1,1,1]], expected: 0 },
                { input: [[1,0,1,0,1],[1,1,1,0,0]], expected: 60 }
            ],
            xpReward: 150,
            hint: 'Use um loop e um contador. Depois faça (acertos / predictions.length) * 100. Use Math.round().'
        },
        {
            id: 4,
            name: 'Gerador de Respostas IA',
            difficulty: 'hard',
            icon: '💬',
            description: 'Crie um chatbot simples que responde de forma diferente para saudação, pergunta ou ajuda.',
            signature: 'generateResponse(input) → string',
            functionName: 'generateResponse',
            template:
`function generateResponse(input) {
  const lower = input.toLowerCase();
  // Se contiver "hello"/"hi" → saudação
  // Se contiver "?" → resposta de pesquisa
  // Se contiver "help"/"ajuda" → suporte
  // Caso contrário → resposta padrão
  // SEU CÓDIGO AQUI

}`,
            testCases: [
                { input: ['hello there'], expectedContains: ['hello','hi','greetings','olá','saudação'] },
                { input: ['can you help me?'], expectedContains: ['help','ajuda','suporte','assist','question','pergunta'] },
                { input: ['I need help with this'], expectedContains: ['help','ajuda','suporte','assist'] },
                { input: ['random text nothing special'], expectedContains: ['understand','entendo','default','padrão','sorry','desculpe','try','tentar'] }
            ],
            xpReward: 200,
            hint: 'Use if/else com .includes() e retorne strings apropriadas. Lembre-se da ordem: saudação → pergunta → ajuda → padrão.'
        }
    ];

    // Estado
    let currentMissionId = null;
    let completedMissions = JSON.parse(localStorage.getItem('ai_missions')) || {};
    let totalXP = parseInt(localStorage.getItem('ai_xp')) || 0;
    let savedCodes = JSON.parse(localStorage.getItem('ai_codes')) || {};

    function saveState() {
        localStorage.setItem('ai_missions', JSON.stringify(completedMissions));
        localStorage.setItem('ai_xp', totalXP);
        localStorage.setItem('ai_codes', JSON.stringify(savedCodes));
        document.getElementById('autoSaveIndicator').textContent = '💾 Salvo';
        setTimeout(() => { document.getElementById('autoSaveIndicator').textContent = ''; }, 1200);
    }

    // DOM
    const sidebar = document.getElementById('sidebar');
    const codeEditor = document.getElementById('codeEditor');
    const outputContent = document.getElementById('outputContent');
    const missionTitle = document.getElementById('missionTitle');
    const missionText = document.getElementById('missionText');
    const missionSignature = document.getElementById('missionSignature');
    const btnRun = document.getElementById('btnRun');
    const btnHint = document.getElementById('btnHint');
    const btnReset = document.getElementById('btnReset');
    const xpValueEl = document.getElementById('xpValue');
    const missionsCompletedEl = document.getElementById('missionsCompleted');
    const levelValueEl = document.getElementById('levelValue');
    const overallProgress = document.getElementById('overallProgress');
    const achievementToast = document.getElementById('achievementToast');
    const toastMessage = document.getElementById('toastMessage');

    // Funções auxiliares
    function updateStats() {
        xpValueEl.textContent = totalXP;
        const completed = Object.keys(completedMissions).length;
        missionsCompletedEl.textContent = completed;
        overallProgress.style.width = (completed / missions.length) * 100 + '%';
        if (totalXP >= 500) levelValueEl.textContent = 'Especialista';
        else if (totalXP >= 300) levelValueEl.textContent = 'Avançado';
        else if (totalXP >= 150) levelValueEl.textContent = 'Intermediário';
        else if (totalXP >= 50) levelValueEl.textContent = 'Iniciante';
        else levelValueEl.textContent = 'Recruta';
    }

    function addLog(msg, type = 'info') {
        const div = document.createElement('div');
        div.className = `log-line ${type}`;
        div.textContent = msg;
        outputContent.appendChild(div);
        outputContent.scrollTop = outputContent.scrollHeight;
    }

    function addAIMsg(msg) {
        const div = document.createElement('div');
        div.className = 'ai-msg';
        div.textContent = msg;
        outputContent.appendChild(div);
        outputContent.scrollTop = outputContent.scrollHeight;
    }

    function clearOutput() {
        outputContent.innerHTML = '';
    }

    function showAchievement(msg) {
        toastMessage.textContent = msg;
        achievementToast.style.display = 'block';
        achievementToast.style.animation = 'none';
        achievementToast.offsetHeight;
        achievementToast.style.animation = 'slide 0.5s ease';
        setTimeout(() => { achievementToast.style.display = 'none'; }, 3000);
    }

    function renderSidebar() {
        sidebar.innerHTML = '<h3>📋 Missões</h3>';
        missions.forEach(m => {
            const btn = document.createElement('div');
            btn.className = 'mission-btn';
            if (currentMissionId === m.id) btn.classList.add('active');
            if (completedMissions[m.id]) btn.classList.add('completed');
            btn.innerHTML = `
                <div class="status">${completedMissions[m.id] ? '✓' : ''}</div>
                <div class="info">
                    <div class="name">${m.icon} ${m.name}</div>
                    <div class="difficulty">${m.difficulty === 'easy' ? '🟢 Fácil' : m.difficulty === 'medium' ? '🟡 Médio' : '🔴 Difícil'} | +${m.xpReward} XP</div>
                </div>
            `;
            btn.addEventListener('click', () => selectMission(m.id));
            sidebar.appendChild(btn);
        });
    }

    function selectMission(id) {
        currentMissionId = id;
        const m = missions.find(m => m.id === id);
        if (!m) return;

        missionTitle.textContent = `${m.icon} ${m.name}`;
        missionText.textContent = m.description;
        missionSignature.textContent = m.signature;
        missionSignature.style.display = 'inline-block';

        codeEditor.value = savedCodes[id] || m.template;

        renderSidebar();
        clearOutput();
        addAIMsg(`Missão ${id}: ${m.name}. Escreva a função e clique em "Executar Missão".`);
        codeEditor.focus();
    }

    function runMission() {
        if (!currentMissionId) {
            addLog('⚠️ Selecione uma missão primeiro!', 'warning');
            return;
        }
        const mission = missions.find(m => m.id === currentMissionId);
        const userCode = codeEditor.value;

        savedCodes[currentMissionId] = userCode;
        saveState();
        clearOutput();
        addAIMsg(`Executando testes da missão "${mission.name}"...`);

        // Avaliar função
        let func;
        try {
            // Envolve o código para retornar a função alvo
            const wrapped = `"use strict"; ${userCode}; return typeof ${mission.functionName} === 'function' ? ${mission.functionName} : undefined;`;
            func = new Function(wrapped)();
        } catch (e) {
            addLog(`❌ Erro de sintaxe: ${e.message}`, 'error');
            addAIMsg('Corrija os erros de sintaxe e tente novamente.');
            return;
        }

        if (typeof func !== 'function') {
            addLog(`❌ Função "${mission.functionName}" não encontrada.`, 'error');
            return;
        }

        // Executar testes
        let passed = 0;
        const total = mission.testCases.length;
        mission.testCases.forEach((tc, i) => {
            try {
                const result = func(...tc.input);
                let ok = false;
                if (tc.expectedContains) {
                    const r = String(result).toLowerCase();
                    ok = tc.expectedContains.some(word => r.includes(word.toLowerCase()));
                } else if (Array.isArray(tc.expected)) {
                    ok = Array.isArray(result) && result.length === tc.expected.length &&
                         result.every((v, idx) => v === tc.expected[idx]);
                } else {
                    ok = result === tc.expected;
                }
                if (ok) {
                    passed++;
                    addLog(`✅ Teste ${i+1}: passou`, 'success');
                } else {
                    addLog(`❌ Teste ${i+1}: esperado ${JSON.stringify(tc.expected)}, obtido ${JSON.stringify(result)}`, 'error');
                }
            } catch (e) {
                addLog(`💥 Teste ${i+1}: erro ${e.message}`, 'error');
            }
        });

        addLog(`\n${passed}/${total} testes passaram.`, passed === total ? 'success' : 'warning');

        if (passed === total) {
            if (!completedMissions[mission.id]) {
                completedMissions[mission.id] = true;
                totalXP += mission.xpReward;
                updateStats();
                saveState();
                addAIMsg(`🎉 Missão concluída! +${mission.xpReward} XP.`);
                showAchievement(`Missão ${mission.name} completa! +${mission.xpReward} XP`);
                renderSidebar();
                if (Object.keys(completedMissions).length === missions.length) {
                    setTimeout(() => addAIMsg('🌟 Todas as missões completadas! Você é um Mestre da IA!'), 500);
                }
            } else {
                addAIMsg('Missão já completada anteriormente.');
            }
        } else {
            addAIMsg('Ainda não passou em todos os testes. Revise e tente novamente.');
        }
    }

    btnRun.addEventListener('click', runMission);
    codeEditor.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            runMission();
        }
    });

    btnHint.addEventListener('click', () => {
        if (!currentMissionId) return;
        const m = missions.find(m => m.id === currentMissionId);
        addAIMsg(`💡 Dica: ${m.hint}`);
    });

    btnReset.addEventListener('click', () => {
        if (!currentMissionId) return;
        const m = missions.find(m => m.id === currentMissionId);
        codeEditor.value = m.template;
        savedCodes[currentMissionId] = m.template;
        saveState();
        addLog('🔄 Código resetado.', 'info');
    });

    // Inicialização
    updateStats();
    renderSidebar();
    const first = missions.find(m => !completedMissions[m.id]) || missions[0];
    selectMission(first.id);
})();
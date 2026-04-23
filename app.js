document.addEventListener('DOMContentLoaded', () => {
    // Application State
    const state = {
        answers: {},
        signals: {
            axis1: { count: { internal: 0, external: 0 }, last: null },
            axis2: { count: { contribution: 0, entitlement: 0 }, last: null },
            axis3: { count: { self: 0, others: 0 }, last: null }
        },
        currentNodeId: 'START',
        lastQuestionAnswered: null,
        history: []
    };

    // Index nodes for quick lookup
    const nodes = {};
    treeData.nodes.forEach(n => {
        nodes[n.id] = n;
    });

    const messagesArea = document.getElementById('messages-area');
    const inputArea = document.getElementById('input-area');
    const progressBar = document.getElementById('progress-bar');
    
    // Calculate total interactive nodes to estimate progress
    const totalQuestions = treeData.nodes.filter(n => n.type === 'question').length;
    
    // UI Helpers
    function scrollToBottom() {
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    function showTypingIndicator(duration) {
        return new Promise(resolve => {
            const id = 'typing-' + Date.now();
            const typingHtml = `
                <div id="${id}" class="typing-indicator">
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                    <div class="typing-dot"></div>
                </div>
            `;
            messagesArea.insertAdjacentHTML('beforeend', typingHtml);
            scrollToBottom();
            
            setTimeout(() => {
                const el = document.getElementById(id);
                if (el) el.remove();
                resolve();
            }, duration);
        });
    }

    function addMessage(text, sender = 'agent', typeClass = '') {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${sender} ${typeClass}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        
        msgDiv.appendChild(contentDiv);
        messagesArea.appendChild(msgDiv);
        scrollToBottom();
    }

    function renderOptions(options, parentNodeId) {
        inputArea.innerHTML = '';
        if (!options) return;

        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt.label;
            btn.onclick = () => {
                // Handle Selection
                inputArea.innerHTML = ''; // clear options
                addMessage(opt.label, 'user');
                state.answers[parentNodeId] = opt.value;
                state.lastQuestionAnswered = parentNodeId;
                
                const node = nodes[parentNodeId];
                if (node.target) {
                    advanceTo(node.target);
                } else {
                    console.error("No target found for question node", node);
                }
            };
            inputArea.appendChild(btn);
        });
    }

    function updateProgress() {
        const currentQuestionsAnswered = Object.keys(state.answers).length;
        const percentage = Math.min(100, (currentQuestionsAnswered / 8) * 100); 
        progressBar.style.width = `${percentage}%`;
    }

    // Logic Helpers
    function processSignal(signalStr) {
        if (!signalStr) return;
        const [axis, pole] = signalStr.split(':');
        if (state.signals[axis] && state.signals[axis].count[pole] !== undefined) {
            state.signals[axis].count[pole]++;
            state.signals[axis].last = pole;
        }
    }

    function getDominant(axis) {
        const data = state.signals[axis];
        if (!data) return null;
        
        const poles = Object.keys(data.count);
        const countA = data.count[poles[0]];
        const countB = data.count[poles[1]];
        
        if (countA > countB) return poles[0];
        if (countB > countA) return poles[1];
        return data.last || poles[0]; // tie breaker
    }

    function interpolateText(text) {
        if (!text) return text;
        
        return text.replace(/{([^}]+)}/g, (match, expression) => {
            // E.g., A1_OPEN.answer
            if (expression.includes('.answer')) {
                const nodeId = expression.split('.')[0];
                const rawAnswer = state.answers[nodeId] || '';
                const node = nodes[nodeId];
                if (node && node.options) {
                    const opt = node.options.find(o => o.value === rawAnswer);
                    if (opt) return opt.label;
                }
                return rawAnswer;
            }
            
            // E.g., axis1.dominant
            if (expression.includes('.dominant')) {
                const axis = expression.split('.')[0];
                return getDominant(axis);
            }
            
            return match; 
        });
    }

    function evaluateConditions(options) {
        for (const opt of options) {
            if (!opt.condition) return opt.target; // fallback if no condition
            
            const conditions = opt.condition.split(' AND ');
            let allMatch = true;
            
            for (const cond of conditions) {
                // e.g., answer=val1|val2
                if (cond.startsWith('answer=')) {
                    const expectedVals = cond.split('=')[1].split('|');
                    const actualVal = state.answers[state.lastQuestionAnswered];
                    if (!expectedVals.includes(actualVal)) {
                        allMatch = false;
                        break;
                    }
                }
                // e.g., signal=axis1:internal
                else if (cond.startsWith('signal=')) {
                    const expectedSignal = cond.split('=')[1];
                    const [axis, pole] = expectedSignal.split(':');
                    if (state.signals[axis].last !== pole) {
                        allMatch = false;
                        break;
                    }
                }
                // e.g., axis2.dominant=contribution
                else if (cond.includes('.dominant=')) {
                    const [axisExp, expected] = cond.split('=');
                    const axis = axisExp.split('.')[0];
                    if (getDominant(axis) !== expected) {
                        allMatch = false;
                        break;
                    }
                }
                // e.g., axis2.entitlement>=2
                else if (cond.includes('>=')) {
                    const [axisExp, valStr] = cond.split('>=');
                    const [axis, pole] = axisExp.split('.');
                    const expectedVal = parseInt(valStr, 10);
                    if (state.signals[axis].count[pole] < expectedVal) {
                        allMatch = false;
                        break;
                    }
                }
                // e.g., axis2.entitlement<2
                else if (cond.includes('<')) {
                    const [axisExp, valStr] = cond.split('<');
                    const [axis, pole] = axisExp.split('.');
                    const expectedVal = parseInt(valStr, 10);
                    if (state.signals[axis].count[pole] >= expectedVal) {
                        allMatch = false;
                        break;
                    }
                }
            }
            
            if (allMatch) return opt.target;
        }
        console.error("No condition matched for decision node", state.currentNodeId);
        return null;
    }

    // Engine loop
    async function advanceTo(nodeId) {
        if (!nodeId) return;
        state.currentNodeId = nodeId;
        const node = nodes[nodeId];
        
        if (!node) {
            console.error("Node not found", nodeId);
            return;
        }

        processSignal(node.signal);
        
        if (node.type === 'decision') {
            const nextNodeId = evaluateConditions(node.options);
            advanceTo(nextNodeId);
            return;
        }
        
        updateProgress();
        
        const typingDuration = node.type === 'summary' ? 2000 : 800;
        await showTypingIndicator(typingDuration);

        let nodeText = interpolateText(node.text);

        if (node.type === 'summary') {
            const dom1 = getDominant('axis1');
            const dom2 = getDominant('axis2');
            const dom3 = getDominant('axis3');
            
            nodeText = nodeText.replace('{axis1.summary}', node.summaryTemplates.axis1[dom1] || '');
            nodeText = nodeText.replace('{axis2.summary}', node.summaryTemplates.axis2[dom2] || '');
            nodeText = nodeText.replace('{axis3.summary}', node.summaryTemplates.axis3[dom3] || '');
            
            const overallKey = `${dom1}_${dom2}_${dom3}`;
            nodeText = nodeText.replace('{overall_reflection}', node.summaryTemplates.overall[overallKey] || '');
        }

        if (nodeText) {
            addMessage(nodeText, 'agent', node.type);
        }

        if (node.type === 'question') {
            renderOptions(node.options, node.id);
        } else if (node.type === 'start' || node.type === 'bridge' || node.type === 'reflection') {
            const wordCount = nodeText ? nodeText.split(' ').length : 10;
            const readDelayMs = Math.min(4000, Math.max(1500, (wordCount / 3) * 1000));
            
            setTimeout(() => {
                advanceTo(node.target);
            }, readDelayMs);
        } else if (node.type === 'summary') {
            setTimeout(() => {
                advanceTo(node.target);
            }, 3000);
        } else if (node.type === 'end') {
            progressBar.style.width = '100%';
            progressBar.style.background = '#10b981';
        }
    }

    advanceTo('START');
});

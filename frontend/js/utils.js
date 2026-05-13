function mostrarMensagem(elementoId, mensagem, tipo = "success") { const el = document.getElementById(elementoId); if (!el) return; el.className = `message ${tipo}`; el.textContent = mensagem; }
function limparMensagem(elementoId) { const el = document.getElementById(elementoId); if (!el) return; el.textContent = ""; el.className = "message hidden"; }
function obterValorCampo(id) { const el = document.getElementById(id); return el ? el.value.trim() : ""; }
function limparFormulario(formId) { const form = document.getElementById(formId); if (form) form.reset(); }
function criarElemento(tag, classe, texto) { const el = document.createElement(tag); if (classe) el.className = classe; if (texto !== undefined) el.textContent = texto; return el; }
function formatarData(data) { if (!data) return "-"; const d = new Date(data); return isNaN(d.getTime()) ? "-" : d.toLocaleString("pt-BR"); }
function traduzirStatus(status) { return ({aberto:"Aberto",em_atendimento:"Em atendimento",aguardando_usuario:"Aguardando usuário",resolvido:"Resolvido",cancelado:"Cancelado"})[status] || status; }
function traduzirPrioridade(prioridade) { return ({baixa:"Baixa",media:"Média",alta:"Alta",urgente:"Urgente"})[prioridade] || prioridade; }

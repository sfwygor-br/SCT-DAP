function inicializarAberturaChamado(){carregarCategorias();document.getElementById('form-abrir-chamado').addEventListener('submit',abrirChamado);document.getElementById('btn-limpar').addEventListener('click',limparFormularioChamado);} 
function carregarCategorias(){const categorias=['Hardware','Software','Rede','Acesso','Impressora'];const select=document.getElementById('categoria');select.innerHTML='<option value="">Selecione</option>';categorias.forEach(c=>{const o=document.createElement('option');o.value=c;o.textContent=c;select.appendChild(o);});/* TODO: Substituir mock por fetch GET /categorias/ativas */}
function montarObjetoChamado(){return{solicitante:obterValorCampo('solicitante'),contato:obterValorCampo('contato'),setor:obterValorCampo('setor'),titulo:obterValorCampo('titulo'),descricao:obterValorCampo('descricao'),categoria:obterValorCampo('categoria'),prioridade:obterValorCampo('prioridade')}}
function validarDadosChamado(d){return d.solicitante&&d.contato&&d.setor&&d.titulo&&d.descricao&&d.categoria&&d.prioridade}
function abrirChamado(event){event.preventDefault();limparMensagem('mensagem-abrir-chamado');const dados=montarObjetoChamado();if(!validarDadosChamado(dados)){mostrarMensagem('mensagem-abrir-chamado','Preencha todos os campos obrigatórios.','error');return;}/* TODO 1: Capturar dados do formulário (já estruturado em dados).
TODO 2: Validar regras extras de negócio (tamanho de texto, formato de contato etc.).
TODO 3: Enviar POST /chamados com fetch usando API_URL.
TODO 4: Tratar resposta do backend (sucesso/erro).
TODO 5: Exibir id/protocolo retornado. */const chamadoMock={id:Math.floor(Math.random()*9000)+1000,...dados,dataAbertura:new Date().toISOString()};exibirProtocoloChamado(chamadoMock);mostrarMensagem('mensagem-abrir-chamado','Chamado simulado com sucesso (modo demonstração).','success');}
function exibirProtocoloChamado(chamado){const el=document.getElementById('protocolo-chamado');el.classList.remove('hidden');el.innerHTML=`<strong>Protocolo gerado:</strong> #${chamado.id}<br><small>Guarde este número para acompanhar o atendimento.</small>`;}
function limparFormularioChamado(){limparFormulario('form-abrir-chamado');limparMensagem('mensagem-abrir-chamado');document.getElementById('protocolo-chamado').classList.add('hidden');}
document.addEventListener('DOMContentLoaded',inicializarAberturaChamado);

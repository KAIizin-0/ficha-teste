// ============================================
//  CORE STATE & INITIALIZATION
// ============================================

let currentTab = 'tab-identificacao';
let characterData = {
  // Aba de Identificação
  profileImage: null,
  name: '',
  age: null,
  height: null,
  weight: null,
  concept: '',
  motivation: '',

  // Aba de Atributos
  attributes: {
    corpo: 1,
    agilidade: 1,
    intelecto: 1,
    vontade: 1,
    eter: 1
  },
  points: {
    total: 9, // Todos os atributos começam em 1 (5 pontos) + 4 pontos para distribuir
    spent: 5,
  },

  // Aba de Classes
  selectedClass: null,
  selectedTalents: {
    vanguarda: [],
    atirador: [],
    canalizador: [],
    especialista: []
  },
};

let currentDisplayClass = 'vanguarda'; // Classe mostrada no painel grande

// Dados estáticos das classes
const classDisplayData = {
  vanguarda: {
    name: 'VANGUARDA',
    desc: 'Guerreiro implacável que avança na linha de frente com força bruta.',
    defense: 11, life: 5, ether: 1,
    talents: [
      { id: 'escudo', name: 'ESCUDO VIVO', desc: 'Absorve 3 dano extra', icon: '🛡️' },
      { id: 'golpe', name: 'GOLPE TROVEJANTE', desc: '+5 dano em ataques C-a-C', icon: '💥' },
      { id: 'provocacao', name: 'PROVOCAÇÃO', desc: 'Força inimigo a atacar (VT DT15)', icon: '😤' },
      { id: 'furia', name: 'FÚRIA', desc: 'Com HP baixo, revide s/ defesa', icon: '🔥' }
    ]
  },
  atirador: {
    name: 'ATIRADOR',
    desc: 'Elimina ameaças à distância com precisão mortal.',
    defense: 13, life: 0, ether: 2,
    talents: [
      { id: 'tiro', name: 'TIRO CERTO', desc: '+2 em ataques de longo alcance', icon: '🎯' },
      { id: 'recarga', name: 'RECARGA RÁPIDA', desc: 'Recarrega arma como ação livre', icon: '🔄' },
      { id: 'gatilho', name: 'GATILHO NERVOSO', desc: '3 tiros de uma vez (2 no teste)', icon: '😰' },
      { id: 'marca', name: 'MARCA DA MORTE', desc: '+30 dano ao alvo marcado (5+)', icon: '☠️' }
    ]
  },
  canalizador: {
    name: 'CANALIZADOR',
    desc: 'Manipula o Éter para liberar energia em combate.',
    defense: 12, life: 1, ether: 5,
    talents: [
      { id: 'remanescente', name: 'REMANESCENTE', desc: '+3 em poderes (gasta 1 energia)', icon: '🌟' },
      { id: 'fluxo', name: 'CONTROLE DE FLUXO', desc: 'Recupera 1 energia por turno', icon: '🌊' },
      { id: 'imp', name: 'I.M.P.', desc: 'Poder em área 1d6 + atordoa', icon: '💡' },
      { id: 'barreira', name: 'BARREIRA ETÉREA', desc: '+3 defesa contra ataques', icon: '🔮' }
    ]
  },
  especialista: {
    name: 'ESPECIALISTA',
    desc: 'Usa tecnologia para reparar, hackear e sabotar.',
    defense: 14, life: 0, ether: 2,
    talents: [
      { id: 'drone', name: 'DRONE AUXILIAR', desc: 'Invoca drone que distrai (-2 ataque)', icon: '🤖' },
      { id: 'hack', name: 'HACK RÁPIDO', desc: 'Desativa inimigo tech 1 turno (DT12)', icon: '💻' },
      { id: 'reparo', name: 'REPARO AUTOMÁTICO', desc: 'Repara 2 itens (seu + aliado)', icon: '🔧' },
      { id: 'armadilha', name: 'ARMADILHA TECH', desc: 'Mina 1d6 dano + atordoa', icon: '💣' }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 App iniciado!');
  openTab('tab-identificacao');
  updateAttributeUI();
  updatePointsUI();
  selectClassDisplay('vanguarda');
  updateProgressBar();
});

// ============================================
// NAVEGAÇÃO POR ABAS
// ============================================

function openTab(tabId) {
  currentTab = tabId;
  
  // Esconder todos os painéis
  document.querySelectorAll('.tab-panel').forEach(panel => {
    panel.style.display = 'none';
  });

  // Desativar todos os botões
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Mostrar painel e ativar botão
  document.getElementById(tabId).style.display = 'block';
  const activeButton = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
  if (activeButton) {
    activeButton.classList.add('active');
  }

  // Se a aba for de resumo, preencher os dados
  if (tabId === 'tab-recursos-final') {
    fillSummary();
  }

  updateProgressBar();
}

function updateProgressBar() {
  const tabs = ['tab-identificacao', 'tab-atributos', 'tab-classes', 'tab-recursos-final'];
  const currentIndex = tabs.indexOf(currentTab);
  const progressPercentage = ((currentIndex + 1) / tabs.length) * 100;
  
  const progressFill = document.getElementById('progressFill');
  if (progressFill) {
    progressFill.style.width = `${progressPercentage}%`;
  }
}

// ============================================
// ABA 1: IDENTIFICAÇÃO
// ============================================

function previewImage(event) {
  const reader = new FileReader();
  reader.onload = function() {
    const output = document.getElementById('profileImage');
    const preview = document.getElementById('profilePreview');
    const placeholder = document.querySelector('.preview-placeholder');
    const btnRemove = document.getElementById('btnRemoveImage');

    characterData.profileImage = reader.result;
    
    output.src = reader.result;
    output.style.display = 'block';
    placeholder.style.display = 'none';
    btnRemove.style.display = 'inline-block';
  }
  reader.readAsDataURL(event.target.files[0]);
}

function removeImage() {
  characterData.profileImage = null;
  
  const output = document.getElementById('profileImage');
  const placeholder = document.querySelector('.preview-placeholder');
  const btnRemove = document.getElementById('btnRemoveImage');
  const input = document.getElementById('profileUpload');

  output.src = '';
  output.style.display = 'none';
  placeholder.style.display = 'block';
  btnRemove.style.display = 'none';
  input.value = ''; // Limpa o input de arquivo
}

// ============================================
// ABA 2: ATRIBUTOS
// ============================================

function changeAttribute(attr, amount) {
  const currentValue = characterData.attributes[attr];
  const newValue = currentValue + amount;

  // Regras de validação
  if (newValue < 0 || newValue > 3) return;

  const pointsAvailable = characterData.points.total - characterData.points.spent;
  if (amount > 0 && pointsAvailable <= 0) {
    alert('⚠️ PONTOS ESGOTADOS!\n\nVocê não tem mais pontos para distribuir.');
    return;
  }

  characterData.attributes[attr] = newValue;
  characterData.points.spent += amount;
  
  updateAttributeUI();
  updatePointsUI();
}

function updateAttributeUI() {
  for (const attr in characterData.attributes) {
    const valueEl = document.getElementById(`val-${attr}`);
    if (valueEl) {
      valueEl.innerText = characterData.attributes[attr];
    }
    // Habilitar/desabilitar botões
    const btnMinus = document.querySelector(`.btn-attr[onclick="changeAttribute('${attr}', -1)"]`);
    const btnPlus = document.querySelector(`.btn-attr[onclick="changeAttribute('${attr}', 1)"]`);
    if(btnMinus) btnMinus.disabled = characterData.attributes[attr] <= 0;
    if(btnPlus) btnPlus.disabled = characterData.attributes[attr] >= 3;
  }
}

function updatePointsUI() {
  const pointsRemaining = characterData.points.total - characterData.points.spent;
  const pointsEl = document.getElementById('pointsRemaining');
  if (pointsEl) {
    pointsEl.innerText = pointsRemaining;
    
    pointsEl.classList.remove('warning', 'danger', 'success');
    if (pointsRemaining <= 2 && pointsRemaining > 0) {
      pointsEl.classList.add('warning');
    } else if (pointsRemaining === 0) {
      pointsEl.classList.add('success');
    }
  }

  // Desabilitar todos os botões '+' se os pontos acabarem
  const pointsAvailable = characterData.points.total - characterData.points.spent;
  document.querySelectorAll('.btn-attr[onclick*=", 1)"]').forEach(btn => {
    btn.disabled = pointsAvailable <= 0;
  });
}

// ============================================
// ABA 3: CLASSES & TALENTOS
// ============================================

function selectClassDisplay(className) {
  currentDisplayClass = className;
  
  // Atualizar seleção visual dos portraits
  document.querySelectorAll('.portrait-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.class === className);
  });
  
  // Atualizar painel de display
  const data = classDisplayData[className];
  document.getElementById('classDisplayName').innerText = data.name;
  document.getElementById('classDisplayDesc').innerText = data.desc;
  document.getElementById('classDefenseValue').innerText = data.defense;
  document.getElementById('classLifeValue').innerText = data.life >= 0 ? `+${data.life}` : data.life;
  document.getElementById('classEtherValue').innerText = data.ether >= 0 ? `+${data.ether}` : data.ether;
  
  // Atualizar barras de status
  document.getElementById('classDefenseBar').style.width = `${(data.defense / 20) * 100}%`;
  document.getElementById('classLifeBar').style.width = `${Math.min(((data.life + 10) / 20) * 100, 100)}%`;
  document.getElementById('classEtherBar').style.width = `${Math.min(((data.ether + 5) / 20) * 100, 100)}%`;
  
  // Atualizar imagem da classe
  document.getElementById('classArtImage').src = `assets/images/${className.toLowerCase()}.png`;
  
  updateTalentsGrid(className);
}

function updateTalentsGrid(className) {
  const grid = document.getElementById('talentsGrid');
  const data = classDisplayData[className];
  const selected = characterData.selectedTalents[className];
  
  grid.innerHTML = data.talents.map(talent => `
    <div class="talent-option" data-class="${className}" data-talent="${talent.id}">
      <input type="checkbox" 
             id="talent-${className}-${talent.id}" 
             class="talent-checkbox" 
             onchange="toggleTalent('${className}', '${talent.id}')"
             ${selected.includes(talent.id) ? 'checked' : ''}
             ${selected.length >= 2 && !selected.includes(talent.id) ? 'disabled' : ''}>
      <label for="talent-${className}-${talent.id}" class="talent-label">
        <span class="talent-icon">${talent.icon}</span>
        <span class="talent-name">${talent.name}</span>
        <span class="talent-desc">${talent.desc}</span>
      </label>
    </div>
  `).join('');
  
  updateTalentCounter();
}

function toggleTalent(className, talentId) {
  const selected = characterData.selectedTalents[className];
  const index = selected.indexOf(talentId);
  
  if (index > -1) {
    selected.splice(index, 1);
  } else {
    if (selected.length >= 2) {
      alert('⚠️ MÁXIMO DE 2 TALENTOS!\n\nDesmarque um talento para selecionar outro.');
      document.getElementById(`talent-${className}-${talentId}`).checked = false;
      return;
    }
    selected.push(talentId);
  }

  // Atualiza a classe selecionada se ainda não houver uma
  if (!characterData.selectedClass) {
    characterData.selectedClass = className;
  } else if (characterData.selectedClass !== className) {
    // Se o usuário estava editando outra classe, muda a seleção
    characterData.selectedClass = className;
    // Limpa os talentos da classe anterior se necessário
    for (const key in characterData.selectedTalents) {
      if(key !== className) characterData.selectedTalents[key] = [];
    }
  }

  updateTalentsGrid(className);
  updateSelectedClassBadge();
}

function updateTalentCounter() {
  const selectedCount = characterData.selectedTalents[currentDisplayClass].length;
  const counter = document.getElementById('talentsSelected');
  counter.innerText = selectedCount;
  counter.style.color = selectedCount >= 2 ? 'var(--success)' : 'var(--accent)';
}

function updateSelectedClassBadge() {
  const className = characterData.selectedClass;
  if (!className) return;

  const display = document.getElementById('selectedClassDisplay');
  display.style.display = 'block';
  
  document.getElementById('selectedClassName').innerText = classDisplayData[className].name;
  const talentCount = characterData.selectedTalents[className].length;
  document.getElementById('talentsConfirmed').innerText = `(${talentCount}/2 talentos)`;
}

function changeClass() {
  characterData.selectedClass = null;
  document.getElementById('selectedClassDisplay').style.display = 'none';
  // Não limpa os talentos selecionados para que o usuário não perca a seleção
}


// ============================================
// RESUMO FINAL
// ============================================
function showResources() {
    openTab('tab-recursos-final')
}
function fillSummary() {
  // Coletar dados da identificação
  characterData.name = document.getElementById('charName').value || '--';
  characterData.age = document.getElementById('charAge').value || '--';
  characterData.height = document.getElementById('charHeight').value || '--';
  characterData.weight = document.getElementById('charWeight').value || '--';
  characterData.concept = document.getElementById('charConcept').value || '--';
  characterData.motivation = document.getElementById('charMotivation').value || '--';

  // Perfil
  document.getElementById('summaryName').innerText = characterData.name;
  document.getElementById('summaryConcept').innerText = characterData.concept;
  document.getElementById('summaryAge').innerText = characterData.age;
  document.getElementById('summaryHeight').innerText = characterData.height;
  document.getElementById('summaryWeight').innerText = characterData.weight;
  
  const summaryImg = document.getElementById('summaryProfileImage');
  const summaryPlaceholder = document.getElementById('summaryPlaceholder');
  if (characterData.profileImage) {
    summaryImg.src = characterData.profileImage;
    summaryImg.style.display = 'block';
    summaryPlaceholder.style.display = 'none';
  } else {
    summaryImg.style.display = 'none';
    summaryPlaceholder.style.display = 'block';
  }

  // Classe
  document.getElementById('summaryClass').innerText = characterData.selectedClass ? classDisplayData[characterData.selectedClass].name : '--';

  // Atributos
  for (const attr in characterData.attributes) {
    document.getElementById(`summary${attr.charAt(0).toUpperCase() + attr.slice(1)}`).innerText = characterData.attributes[attr];
  }

  // Recursos
  const resources = calculateResources();
  document.getElementById('summaryLife').innerText = resources.life;
  document.getElementById('summaryEther').innerText = resources.ether;
  document.getElementById('summaryActions').innerText = resources.actions;
  document.getElementById('summaryDefense').innerText = resources.defense;
  document.getElementById('summaryCorruption').innerText = resources.corruption;
  
  // Talentos
  fillTalentsSummary();
  
  // Motivação
  document.getElementById('summaryMotivation').innerText = characterData.motivation;
}

function calculateResources() {
  const attrs = characterData.attributes;
  const classData = characterData.selectedClass ? classDisplayData[characterData.selectedClass] : { life: 0, ether: 0, defense: 10 };

  const life = 10 + (attrs.corpo * 2) + classData.life;
  const ether = 5 + (attrs.eter * 2) + classData.ether;
  const actions = 2 + Math.floor(attrs.agilidade / 2);
  const defense = classData.defense;
  const corruption = attrs.eter * 2;
  
  return { life, ether, actions, defense, corruption };
}

function fillTalentsSummary() {
  const listEl = document.getElementById('summaryTalentsList');
  if (!characterData.selectedClass) {
    listEl.innerHTML = '<p class="no-selection">Nenhuma classe selecionada</p>';
    return;
  }
  
  const selectedIds = characterData.selectedTalents[characterData.selectedClass];
  if (selectedIds.length === 0) {
    listEl.innerHTML = '<p class="no-selection">Nenhum talento selecionado</p>';
    return;
  }

  const allTalents = classDisplayData[characterData.selectedClass].talents;
  const selectedTalentsData = allTalents.filter(t => selectedIds.includes(t.id));

  listEl.innerHTML = selectedTalentsData.map(t => `
    <div class="talent-summary-item">
      <div class="talent-summary-name">${t.icon} ${t.name}</div>
      <div class="talent-summary-desc">${t.desc}</div>
    </div>
  `).join('');
}

// ============================================
// FINALIZAÇÃO
// ============================================

function finalizeCharacter() {
  // Validação final
  if (characterData.points.total - characterData.points.spent > 0) {
    alert('⚠️ PONTOS RESTANTES!\n\nVocê ainda tem pontos de atributo para distribuir.');
    openTab('tab-atributos');
    return;
  }
  if (!characterData.selectedClass) {
    alert('⚠️ CLASSE NÃO SELECIONADA!\n\nEscolha uma classe para finalizar.');
    openTab('tab-classes');
    return;
  }
  if (characterData.selectedTalents[characterData.selectedClass].length < 2) {
    alert('⚠️ TALENTOS INSUFICIENTES!\n\nVocê precisa escolher 2 talentos para sua classe.');
    openTab('tab-classes');
    return;
  }

  console.log("PERSONAGEM FINALIZADO:", characterData);
  alert('✅ PROTOCOLO CONCLUÍDO!\n\nPersonagem criado com sucesso. Veja o console para os dados finais.');
  
  // Aqui você poderia, por exemplo, enviar os dados para um servidor ou salvar localmente.
}

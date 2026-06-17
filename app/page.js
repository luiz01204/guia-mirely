'use client'

import { useState, useEffect, useCallback } from 'react'

// ============================================================
// DADOS
// ============================================================

const CRONO = {
  tri1: [
    '✅ Confirmar gravidez com médico / obstetra',
    '🩺 Iniciar o pré-natal',
    '💊 Começar ácido fólico e vitaminas prescritas',
    '🧪 Fazer exames do 1º trimestre',
    '📸 Ultrassom de 1º trimestre (11–13 semanas)',
    '📅 Calcular a DPP (data provável do parto)',
    '💕 Informar a família próxima',
    '🏥 Pesquisar plano de saúde para o bebê',
    '📖 Começar o diário da gravidez',
    '👩‍⚕️ Confirmar obstetra para toda a gestação',
  ],
  tri2: [
    '📸 Ultrassom morfológico do 2º trimestre (20–24 semanas)',
    '🧪 Exames de 2º trimestre',
    '🥹 Sentir os primeiros movimentos do bebê',
    '💭 Definir o nome do bebê',
    '👔 Comunicar a gravidez no trabalho',
    '🛍️ Começar a montar a lista de enxoval',
    '🏥 Pesquisar e visitar maternidades',
    '👶 Pesquisar e escolher o pediatra',
    '🎀 Planejar o chá de bebê',
    '🚪 Fazer tour na maternidade escolhida',
    '📋 Pesquisar método de parto e plano de parto',
    '📚 Começar curso de preparação para o parto',
    '👗 Comprar roupas de gestante confortáveis',
  ],
  tri3: [
    '🧪 Exames do 3º trimestre',
    '📸 Ultrassom do 3º trimestre',
    '📄 Finalizar e imprimir o plano de parto',
    '🛏️ Montar e organizar o quarto do bebê',
    '🛍️ Comprar e organizar o enxoval completo',
    '🧳 Preparar a mala da maternidade',
    '🚑 Curso de primeiros socorros para bebê',
    '📑 Reunir documentos para o parto',
    '🤱 Estudar sobre amamentação',
    '🍱 Preparar refeições para o congelador',
    '🚗 Instalar e homologar o bebê conforto no carro',
    '🌿 Contratar doula (se desejar)',
  ],
  pos: [
    '📜 Registrar o nascimento (cartório — até 15 dias)',
    '🩺 Agendar consulta de puerpério (6ª semana)',
    '👶 Agendar 1ª consulta com o pediatra',
    '👣 Teste do pezinho (até 5 dias de vida)',
    '👂 Teste da orelhinha',
    '👁️ Teste do olhinho',
    '👅 Teste da linguinha',
    '💉 Vacinas da maternidade: BCG e Hepatite B',
    '🤱 Estabelecer a amamentação',
    '😴 Cuidar do seu descanso sem culpa',
    '🤝 Aceitar ajuda de familiares com leveza',
    '📸 Registrar os primeiros momentos especiais',
  ],
}

const ENXOVAL = [
  { cat: '👕 Roupas (0–3 meses)', items: ['7 macacões de algodão','5 bodies manga longa','5 bodies manga curta','3 calças legging','3 pijamas','4 pares de meia','2 pares de luvas para bebê','2 toucas de algodão','1 agasalho ou moletom','3 saídas de maternidade'] },
  { cat: '🛁 Banho e Higiene', items: ['Banheira para bebê','Suporte/redutor para banheira','Termômetro de banho','Shampoo e sabonete neutro para bebê','Creme hidratante infantil','Algodão hidrófilo','Cotonetes para bebê','Pomada para assadura','Lenços umedecidos (2 pacotes grandes)','Escova de cabelo macia','Cortador de unhas para bebê'] },
  { cat: '🩲 Fraldas e Troca', items: ['Fraldas RN — 1 pacote para começar','Fraldas tamanho P — 2 a 3 pacotes','Trocador portátil','Lençol impermeável para trocador (2 unidades)','Saco para fraldas sujas'] },
  { cat: '🤱 Amamentação', items: ['Almofada de amamentação','3–4 sutiãs de amamentação','2 caixas de absorvente para seios','Creme para mamilos (lanolina)','Bomba tira-leite','5–6 babadores','Panos de boca (10 ou mais)'] },
  { cat: '🍼 Alimentação Complementar', items: ['Mamadeiras — se for usar fórmula','Esterilizador de mamadeiras','Termômetro de alimentos','Potinhos para papinha com tampa','Colheres de silicone para bebê'] },
  { cat: '🛏️ Berço e Sono', items: ['Berço ou mini berço','Colchão de berço firme com capa impermeável','Protetor de berço respirável','3–4 lençóis para berço','2–3 cobertinhas ou mantas leves','Mobile musical','Babá eletrônica ou câmera de monitoramento'] },
  { cat: '🚗 Passeio e Transporte', items: ['Carrinho de bebê','Bebê conforto com base para carro (INMETRO)','Canguru ou sling ergonômico','Bolsa maternidade espaçosa'] },
  { cat: '❤️ Saúde e Bem-estar', items: ['Termômetro digital','Aspirador nasal','Chupeta (ter disponível)','Chocalho e brinquedo de estímulo','Espelho acrílico para berço ou carro'] },
]

const MALA = {
  mae: ['2–3 camisolas abertas na frente (amamentação)','3–4 calcinhas grandes de algodão','Sutiã de amamentação','Absorvente íntimo pós-parto','2–3 pares de meia','Chinelo ou pantufas confortáveis','Roupão leve','Escova de dentes e creme dental','Shampoo e condicionador','Sabonete','Desodorante','Creme hidratante','Absorvente para seios','Creme para mamilos (lanolina)','Snacks leves: biscoito, barra de cereal','Carregador de celular','Fone de ouvido','Livro, tablet ou entretenimento','Documentos: RG, cartão do plano de saúde','Cartão / histórico do pré-natal','Plano de parto impresso'],
  pai: ['1–2 trocas de roupa confortável','Necessaire com produtos de higiene','Carregador de celular','Câmera ou celular carregado para fotos','Snacks e lanches','Dinheiro e cartão','Fone de ouvido','Documentos pessoais','Travesseiro próprio (opcional)'],
  bebe: ['3 bodies','2 macacões','1 saída de maternidade linda para ir para casa 🥰','3 pares de meia','2 toucas','1 par de luvas','1 manta confortável','Fraldas RN — 10 a 12 unidades','Lenços umedecidos','Pomada para assadura'],
}

const DESENVOLVIMENTO = [
  { m:1, e:'👁️', sub:'Chegando ao Mundo', mil:['Foca em rostos a 20–30cm de distância','Reage a sons repentinos','Primeiros sorrisos reflexos','Pescoço frágil — sempre apoiar a cabeça','Dorme a maior parte do tempo'], vac:['BCG — já na maternidade','Hepatite B — já na maternidade'], cons:'Consulta com pediatra no 1º mês' },
  { m:2, e:'😊', sub:'Primeiro Sorriso Social', mil:['Sorriso social — sorrindo de verdade para você!','Acompanha objetos com os olhos','Emite sons: oh, ah','Levanta brevemente a cabeça de bruços','Reconhece vozes familiares'], vac:['Pentavalente (1ª dose)','VIP — Poliomielite (1ª dose)','Pneumocócica 10V (1ª dose)','Rotavírus Humano (1ª dose)'], cons:'' },
  { m:3, e:'🗣️', sub:'Descobrindo a Voz', mil:['Sustenta a cabeça com mais firmeza','Ri em voz alta','Reconhece rostos e vozes familiares','Faz bolhas com a boca','Começa a abrir e fechar as mãos'], vac:[], cons:'' },
  { m:4, e:'✋', sub:'Mãozinhas Ativas', mil:['Vira a cabeça em direção a sons','Pega objetos com as mãos','Se apoia nos antebraços de bruços','Mais expressivo e comunicativo','Leva objetos à boca'], vac:['Pentavalente (2ª dose)','VIP (2ª dose)','Pneumocócica (2ª dose)','Meningocócica C (1ª dose)'], cons:'Consulta com pediatra (4 meses)' },
  { m:5, e:'🔄', sub:'Rolando!', mil:['Vira o corpo nos dois sentidos','Transfere objetos de uma mão para a outra','Reconhece o próprio nome','Demonstra interesse em comida dos adultos','Fica sentado com apoio'], vac:['Pentavalente (3ª dose)','VIP (3ª dose)','Pneumocócica (3ª dose)','Meningocócica C (2ª dose)'], cons:'' },
  { m:6, e:'🥣', sub:'Introdução Alimentar!', mil:['Senta com apoio','Início da alimentação complementar 🎉','Primeiros dentes podem surgir (varia)','Balbucia sílabas: ba, ma, pa','Estranhamento com desconhecidos'], vac:['Influenza (anual)'], cons:'Consulta com pediatra (6 meses)' },
  { m:7, e:'🪑', sub:'Sentado!', mil:['Senta sem apoio (ou quase!)','Imita sons e gestos','Fase de estranhamento pode aumentar','Engatinha (alguns bebês já)','Explora tudo com a boca'], vac:[], cons:'' },
  { m:8, e:'🏠', sub:'Explorando o Mundo', mil:['Fica em pé com apoio em móveis','Diz mama e papa sem associação ainda','Pega objetos pequenos com pinça','Brinca de esconde-achou','Entende permanência dos objetos'], vac:[], cons:'' },
  { m:9, e:'🐣', sub:'Engatinhando!', mil:['Engatinha (maioria dos bebês)','Puxa para ficar de pé','Entende o não','Acena tchau','Explora o ambiente com mais autonomia'], vac:['DTP (1ª dose)','Febre Amarela (conforme região)'], cons:'Consulta com pediatra (9 meses)' },
  { m:10, e:'🚶', sub:'Em Pé!', mil:['Fica de pé sem apoio por alguns segundos','Primeiros passos com apoio de móveis','Imita gestos cotidianos','Entende mais palavras','Aponta para o que quer'], vac:[], cons:'' },
  { m:11, e:'💬', sub:'Primeiras Palavras', mil:['Anda com apoio de móveis ou mãozinha','Diz 1–2 palavras com sentido real','Entende comandos simples','Brinca de forma mais elaborada','Imita adultos em ações cotidianas'], vac:[], cons:'' },
  { m:12, e:'🎂', sub:'1 Aninho! 🎉', mil:['Primeiros passos independentes!','Diz algumas palavras com sentido','Bebe em copo com apoio','Come quase tudo adaptado para ele','Um ano de amor, crescimento e descobertas!'], vac:['SCR: Sarampo, Caxumba, Rubéola','Varicela (Catapora)','DTP — reforço','Pneumocócica — reforço','Meningocócica C — reforço','Hepatite A'], cons:'Consulta com pediatra (1 aninho!) 🎉' },
]

const BIBLIOTECA = {
  livros: [
    { t:'O Bebê: Do Início ao Fim', a:'Academia Americana de Pediatria', d:'A referência mais completa e confiável sobre desenvolvimento e saúde do bebê do nascimento até os 5 anos.' },
    { t:'Parto Ativo', a:'Sheila Kitzinger', d:'Guia essencial sobre tipos de parto, protagonismo feminino e a fisiologia do nascimento.' },
    { t:'O Bebê Mais Feliz do Bairro', a:'Harvey Karp', d:'Técnicas práticas para acalmar bebês e melhorar o sono desde os primeiros dias.' },
    { t:'BLW — Baby-Led Weaning', a:'Gill Rapley & Tracey Murkett', d:'O guia definitivo para a introdução alimentar auto-regulada.' },
    { t:'Segredos de uma Consultora de Amamentação', a:'Bárbara Filgueiras', d:'Tudo sobre amamentação com linguagem acessível, escrito por especialista brasileira.' },
    { t:'Amor, Limites e Liberdade', a:'Silvana Neves Rebelo', d:'Criação respeitosa com limites saudáveis e conexão afetiva com os filhos.' },
  ],
  podcasts: [
    { t:'Mamilos', d:'Maternidade, feminismo e comportamento com linguagem direta e acolhedora. Um dos mais populares do Brasil.' },
    { t:'Papo de Mãe', d:'Conversas honestas sobre os desafios e alegrias da maternidade real, sem filtro.' },
    { t:'Pediatria para Pais', d:'Dicas práticas de pediatria com linguagem simples para o dia a dia com bebês.' },
    { t:'Alimentação Complementar Podcast', d:'Tudo sobre introdução alimentar, BLW e alimentação infantil com especialistas.' },
    { t:'Bebê a Bordo', d:'Jornada pela gravidez e maternidade com especialistas em ginecologia e pediatria.' },
  ],
  sites: [
    { t:'Sociedade Brasileira de Pediatria (SBP)', d:'sbp.com.br — Guias e orientações de saúde infantil elaborados por pediatras brasileiros.' },
    { t:'Ministério da Saúde — Saúde da Criança', d:'saude.gov.br — Caderneta de saúde da criança, calendário de vacinas e programas.' },
    { t:'OPAS/OMS Brasil', d:'paho.org/pt/brasil — Recomendações de saúde materno-infantil da Organização Pan-Americana da Saúde.' },
    { t:'Hospital Albert Einstein — Gestação', d:'einstein.br — Artigos confiáveis sobre gestação, parto e pós-parto por especialistas.' },
  ],
}

const FRASES = [
  { texto: 'Ser mãe é deixar seu coração vagar para sempre fora do seu corpo.', autor: '— Elizabeth Stone' },
  { texto: 'Você é mais corajosa do que acredita, mais forte do que parece e mais amada do que imagina.', autor: '— A.A. Milne (adaptado)' },
  { texto: 'A maternidade é o maior amor que o coração pode conter.', autor: '— Autor desconhecido' },
  { texto: 'Cada batimento do coração do bebê é um poema de amor que você escreveu.', autor: '— Autor desconhecido' },
  { texto: 'Você não está apenas gerando uma vida. Você está gerando um mundo inteiro.', autor: '— Autor desconhecido' },
]

// ============================================================
// UTILITÁRIOS
// ============================================================

function countChecks(checks, prefix, total) {
  let done = 0
  for (let i = 0; i < total; i++) { if (checks[`${prefix}${i}`]) done++ }
  return done
}

function computeStats(checks) {
  let ctot = 0, cdone = 0
  Object.entries(CRONO).forEach(([k, arr]) => {
    ctot += arr.length
    cdone += countChecks(checks, `c${k}_`, arr.length)
  })
  let etot = 0, edone = 0
  ENXOVAL.forEach((cat, ci) => {
    etot += cat.items.length
    edone += countChecks(checks, `e${ci}_`, cat.items.length)
  })
  let mtot = 0, mdone = 0
  Object.entries(MALA).forEach(([k, arr]) => {
    mtot += arr.length
    mdone += countChecks(checks, `m${k}_`, arr.length)
  })
  const gtot = ctot + etot + mtot
  const gdone = cdone + edone + mdone
  return {
    crono: ctot ? Math.round(cdone / ctot * 100) : 0,
    env: etot ? Math.round(edone / etot * 100) : 0,
    mala: mtot ? Math.round(mdone / mtot * 100) : 0,
    geral: gtot ? Math.round(gdone / gtot * 100) : 0,
  }
}

// ============================================================
// COMPONENTES REUTILIZÁVEIS
// ============================================================

function ProgressBar({ done, total, showLabel = true }) {
  const pct = total ? Math.round(done / total * 100) : 0
  return (
    <>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <p className="progress-label">{done} de {total} concluídos</p>}
    </>
  )
}

function CheckList({ items, keyPrefix, checks, onToggle }) {
  return (
    <div>
      {items.map((text, i) => {
        const key = `${keyPrefix}${i}`
        return (
          <div key={key} className={`checklist-item${checks[key] ? ' checked' : ''}`}>
            <input
              type="checkbox"
              id={key}
              checked={!!checks[key]}
              onChange={() => onToggle(key)}
            />
            <label htmlFor={key}>{text}</label>
          </div>
        )
      })}
    </div>
  )
}

function TabBar({ tabs, active, onChange }) {
  return (
    <div className="tab-row">
      {tabs.map(t => (
        <button
          key={t.id}
          className={`tab${active === t.id ? ' active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

function Phrase({ frase }) {
  return (
    <div className="phrase-box">
      &ldquo;{frase.texto}&rdquo;
      <span>{frase.autor}</span>
    </div>
  )
}

// ============================================================
// SEÇÃO: DASHBOARD
// ============================================================

function Dashboard({ stats }) {
  return (
    <div>
      <div className="section-header">
        <h2>Olá, Mirely! 💕</h2>
        <p>Seu painel de progresso da gravidez</p>
      </div>

      <div className="love-box">
        <h3>Uma mensagem especial para você 🌸</h3>
        <p>
          Mirely, você é incrível. Cada dia dessa jornada é uma prova do quanto
          você é forte, amorosa e dedicada. Esse guia foi feito com todo o amor
          do mundo para te acompanhar em cada etapa. Te amo muito! 💕
        </p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{stats.crono}%</div>
          <div className="stat-label">🗓️ Cronograma</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.env}%</div>
          <div className="stat-label">🛍️ Enxoval</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.mala}%</div>
          <div className="stat-label">🧳 Mala</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{stats.geral}%</div>
          <div className="stat-label">⭐ Geral</div>
        </div>
      </div>

      <Phrase frase={FRASES[0]} />

      <div className="card">
        <div className="card-title">📋 O que tem nesse Guia</div>
        {[
          ['🗓️', 'Cronograma da Gravidez', 'Tarefas e consultas por trimestre + pós-parto'],
          ['🛍️', 'Lista de Enxoval Completa', '70+ itens separados por categoria com checkboxes'],
          ['🧳', 'Mala Maternidade', 'Kit completo para mamãe, papai e bebê'],
          ['👶', 'Desenvolvimento do Bebê', 'Marcos do 1º ao 12º mês com vacinas e consultas'],
          ['📚', 'Biblioteca de Estudos', 'Livros, podcasts e sites confiáveis'],
          ['✨', 'Planos e Inspirações', 'Quarto, chá de bebê, diário da gravidez e mais'],
        ].map(([icon, title, sub]) => (
          <div key={title} className="welcome-item">
            <div className="welcome-icon">{icon}</div>
            <div className="welcome-text">
              <strong>{title}</strong>
              <span>{sub}</span>
            </div>
          </div>
        ))}
      </div>

      <Phrase frase={FRASES[2]} />
    </div>
  )
}

// ============================================================
// SEÇÃO: CRONOGRAMA
// ============================================================

function Cronograma({ checks, onToggle }) {
  const [tab, setTab] = useState('tri1')
  const tabs = [
    { id: 'tri1', label: '🌱 1º Tri' },
    { id: 'tri2', label: '🌸 2º Tri' },
    { id: 'tri3', label: '🌺 3º Tri' },
    { id: 'pos',  label: '🍀 Pós-parto' },
  ]
  const titles = {
    tri1: { emoji: '🌱', title: '1º Trimestre', sub: 'Semanas 1–12' },
    tri2: { emoji: '🌸', title: '2º Trimestre', sub: 'Semanas 13–27' },
    tri3: { emoji: '🌺', title: '3º Trimestre', sub: 'Semanas 28–40' },
    pos:  { emoji: '🍀', title: 'Pós-parto', sub: 'Primeiras semanas' },
  }
  const items = CRONO[tab]
  const done = countChecks(checks, `c${tab}_`, items.length)
  const info = titles[tab]

  return (
    <div>
      <div className="section-header">
        <h2>🗓️ Cronograma da Gravidez</h2>
        <p>Organize sua jornada trimestre a trimestre, Mirely</p>
      </div>
      <TabBar tabs={tabs} active={tab} onChange={setTab} />
      <div className="card">
        <div className="card-title">
          {info.emoji} {info.title}{' '}
          <span style={{ fontSize: '.75rem', fontWeight: 400, color: 'var(--text-light)' }}>{info.sub}</span>
        </div>
        <ProgressBar done={done} total={items.length} />
        <br />
        <CheckList items={items} keyPrefix={`c${tab}_`} checks={checks} onToggle={onToggle} />
      </div>
    </div>
  )
}

// ============================================================
// SEÇÃO: ENXOVAL
// ============================================================

function Enxoval({ checks, onToggle }) {
  const [openCats, setOpenCats] = useState({})
  let etot = 0, edone = 0
  ENXOVAL.forEach((cat, ci) => {
    etot += cat.items.length
    edone += countChecks(checks, `e${ci}_`, cat.items.length)
  })
  const envPct = etot ? Math.round(edone / etot * 100) : 0

  const toggleCat = (ci) => setOpenCats(p => ({ ...p, [ci]: !p[ci] }))

  return (
    <div>
      <div className="section-header">
        <h2>🛍️ Lista de Enxoval</h2>
        <p>70+ itens organizados por categoria — toque para expandir</p>
      </div>

      <div className="card" style={{ padding: '14px 18px' }}>
        <div className="progress-row">
          <span style={{ fontWeight: 700, fontSize: '.88rem' }}>Progresso total</span>
          <span style={{ fontWeight: 800, color: 'var(--pink-dark)' }}>{envPct}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${envPct}%` }} />
        </div>
        <p className="progress-label">{edone} de {etot} itens marcados</p>
      </div>

      {ENXOVAL.map((cat, ci) => {
        const catDone = countChecks(checks, `e${ci}_`, cat.items.length)
        const catPct = Math.round(catDone / cat.items.length * 100)
        const isOpen = !!openCats[ci]
        return (
          <div key={ci} className="card">
            <div className="env-cat-header" onClick={() => toggleCat(ci)}>
              <div className="card-title" style={{ margin: 0, flex: 1 }}>
                {cat.cat}{' '}
                <span className="badge badge-pink">{catDone}/{cat.items.length}</span>
              </div>
              <span className={`env-cat-arrow${isOpen ? ' open' : ''}`}>▼</span>
            </div>
            <div className="progress-bar" style={{ marginTop: 8 }}>
              <div className="progress-fill" style={{ width: `${catPct}%` }} />
            </div>
            {isOpen && (
              <div style={{ marginTop: 10 }}>
                <CheckList
                  items={cat.items}
                  keyPrefix={`e${ci}_`}
                  checks={checks}
                  onToggle={onToggle}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

// ============================================================
// SEÇÃO: MALA
// ============================================================

function Mala({ checks, onToggle }) {
  const [tab, setTab] = useState('mae')
  const tabs = [
    { id: 'mae',  label: '💗 Mamãe' },
    { id: 'pai',  label: '💙 Papai' },
    { id: 'bebe', label: '🍼 Bebê' },
  ]
  const titles = { mae: '💗 Mala da Mamãe', pai: '💙 Mala do Papai', bebe: '🍼 Mala do Bebê' }
  const items = MALA[tab]
  const done = countChecks(checks, `m${tab}_`, items.length)

  return (
    <div>
      <div className="section-header">
        <h2>🧳 Mala Maternidade</h2>
        <p>Tudo o que vocês precisam levar para a hora do parto</p>
      </div>
      <TabBar tabs={tabs} active={tab} onChange={setTab} />
      <div className="card">
        <div className="card-title">{titles[tab]}</div>
        <ProgressBar done={done} total={items.length} />
        <br />
        <CheckList items={items} keyPrefix={`m${tab}_`} checks={checks} onToggle={onToggle} />
      </div>
    </div>
  )
}

// ============================================================
// SEÇÃO: DESENVOLVIMENTO
// ============================================================

function Desenvolvimento() {
  const [openMonth, setOpenMonth] = useState(null)

  const toggle = (m) => setOpenMonth(prev => prev === m ? null : m)

  return (
    <div>
      <div className="section-header">
        <h2>👶 Desenvolvimento do Bebê</h2>
        <p>Marcos do 1º ao 12º mês — toque no mês para ver detalhes</p>
      </div>
      <div className="month-grid">
        {DESENVOLVIMENTO.map(m => {
          const isOpen = openMonth === m.m
          return (
            <div
              key={m.m}
              className={`month-card${isOpen ? ' open' : ''}`}
              onClick={() => toggle(m.m)}
            >
              <div className="month-number">Mês {m.m}</div>
              <div className="month-emoji">{m.e}</div>
              <div className="month-title">{m.sub}</div>
              {isOpen && (
                <div className="detail-panel">
                  <p style={{ fontSize: '.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.05em', color: 'var(--pink)', marginBottom: 6 }}>Marcos</p>
                  <ul className="milestone-list">
                    {m.mil.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                  {m.vac.length > 0 && (
                    <div className="vacina-box">
                      <strong>💉 Vacinas:</strong><br />
                      {m.vac.join(' · ')}
                    </div>
                  )}
                  {m.cons && (
                    <div className="consulta-box">🩺 {m.cons}</div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ============================================================
// SEÇÃO: BIBLIOTECA
// ============================================================

function Biblioteca() {
  const [tab, setTab] = useState('livros')
  const tabs = [
    { id: 'livros',   label: '📖 Livros' },
    { id: 'podcasts', label: '🎧 Podcasts' },
    { id: 'sites',    label: '🌐 Sites' },
  ]

  const renderItems = () => {
    const data = BIBLIOTECA[tab]
    return data.map((item, i) => (
      <div key={i} className="resource-item">
        <div className="resource-title">
          {tab === 'livros' ? '📖' : tab === 'podcasts' ? '🎧' : '🌐'} {item.t}
        </div>
        {item.a && <div className="resource-desc" style={{ fontStyle: 'italic', marginBottom: 2 }}>por {item.a}</div>}
        <div className="resource-desc">{item.d}</div>
      </div>
    ))
  }

  return (
    <div>
      <div className="section-header">
        <h2>📚 Biblioteca de Estudos</h2>
        <p>Conteúdos confiáveis selecionados com carinho para você, Mirely</p>
      </div>
      <TabBar tabs={tabs} active={tab} onChange={setTab} />
      <div className="card">
        <div className="card-title">
          {tab === 'livros' ? '📖 Livros Recomendados' : tab === 'podcasts' ? '🎧 Podcasts' : '🌐 Sites Confiáveis'}
        </div>
        {renderItems()}
      </div>
    </div>
  )
}

// ============================================================
// SEÇÃO: PLANOS
// ============================================================

function Planos({ notes, updateNote }) {
  const field = (id, label, placeholder, isTextarea = true, type = 'text') => (
    <div key={id}>
      <label className="input-label" htmlFor={id}>{label}</label>
      {isTextarea ? (
        <textarea
          id={id}
          value={notes[id] || ''}
          onChange={e => updateNote(id, e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          id={id}
          type={type}
          className="text-input"
          value={notes[id] || ''}
          onChange={e => updateNote(id, e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  )

  return (
    <div>
      <div className="section-header">
        <h2>✨ Planos e Inspirações</h2>
        <p>Seu espaço para sonhar, planejar e registrar tudo, Mirely</p>
      </div>

      <div className="card">
        <div className="card-title">🛏️ Quarto do Bebê</div>
        {field('quarto-tema', 'Tema / decoração desejada', 'Ex: Safári, Estrelas, Neutro bege, Nuvens...')}
        {field('quarto-itens', 'Itens para comprar / links de inspiração', 'Anote lojas, links e referências...')}
      </div>

      <div className="card">
        <div className="card-title">🎀 Chá de Bebê</div>
        {field('cha-tema', 'Tema', 'Ex: Jardim Encantado, Floral, Borboletinhas...', false)}
        {field('cha-data', 'Data prevista', '', false, 'date')}
        {field('cha-conv', 'Número estimado de convidados', 'Ex: 30', false, 'number')}
        {field('cha-notas', 'Anotações (local, buffet, lista de presentes...)', 'Escreva livremente aqui...')}
      </div>

      <div className="card">
        <div className="card-title">👶 Nome do Bebê</div>
        {field('nomes', 'Nomes favoritos', 'Liste os nomes que você está considerando, com significados e inspirações...')}
      </div>

      <Phrase frase={FRASES[4]} />

      <div className="card">
        <div className="card-title">📝 Anotações Gerais</div>
        <textarea
          value={notes['geral'] || ''}
          onChange={e => updateNote('geral', e.target.value)}
          placeholder="Use esse espaço para anotar qualquer coisa importante que quiser lembrar..."
          style={{ minHeight: 130 }}
        />
      </div>

      <div className="card">
        <div className="card-title">💭 Diário da Gravidez</div>
        <p style={{ fontSize: '.83rem', color: 'var(--text-light)', marginBottom: 10 }}>
          Como você está se sentindo hoje? Que emoções estão passando? Escreva livremente — essa fase é única e merece ser lembrada. 🥰
        </p>
        <textarea
          value={notes['diario'] || ''}
          onChange={e => updateNote('diario', e.target.value)}
          placeholder="Comece escrevendo como você está se sentindo agora..."
          style={{ minHeight: 160 }}
        />
      </div>
    </div>
  )
}

// ============================================================
// COMPONENTE PRINCIPAL
// ============================================================

const NAV_ITEMS = [
  { id: 'dashboard',     label: '🏠 Início' },
  { id: 'cronograma',    label: '🗓️ Cronograma' },
  { id: 'enxoval',       label: '🛍️ Enxoval' },
  { id: 'mala',          label: '🧳 Mala' },
  { id: 'desenvolvimento', label: '👶 Desenvolvimento' },
  { id: 'biblioteca',    label: '📚 Biblioteca' },
  { id: 'planos',        label: '✨ Planos' },
]

export default function GuiaMirely() {
  const [section, setSection] = useState('dashboard')
  const [checks, setChecks] = useState({})
  const [notes, setNotes] = useState({})
  const [mounted, setMounted] = useState(false)

  // Carrega dados do localStorage após montar (evita erro SSR)
  useEffect(() => {
    setMounted(true)
    try {
      const c = localStorage.getItem('mirely_checks')
      if (c) setChecks(JSON.parse(c))
      const n = localStorage.getItem('mirely_notes')
      if (n) setNotes(JSON.parse(n))
    } catch (_) {}
  }, [])

  const toggleCheck = useCallback((key) => {
    setChecks(prev => {
      const next = { ...prev, [key]: !prev[key] }
      localStorage.setItem('mirely_checks', JSON.stringify(next))
      return next
    })
  }, [])

  const updateNote = useCallback((key, value) => {
    setNotes(prev => {
      const next = { ...prev, [key]: value }
      localStorage.setItem('mirely_notes', JSON.stringify(next))
      return next
    })
  }, [])

  const stats = computeStats(checks)

  const handleNav = (id) => {
    setSection(id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!mounted) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: 'var(--cream)' }}>
        <div style={{ fontSize: '2rem' }}>🌸</div>
      </div>
    )
  }

  return (
    <>
      <header className="header">
        <div className="header-emoji">🌸</div>
        <h1>Guia da Mamãe Mirely</h1>
        <p className="header-sub">Tudo organizado para você viver essa fase com leveza e alegria ✨</p>
        <p className="header-love">Feito com todo amor do mundo para você 💕</p>
      </header>

      <nav>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`nav-btn${section === item.id ? ' active' : ''}`}
            onClick={() => handleNav(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <main className="main">
        {section === 'dashboard'      && <Dashboard stats={stats} />}
        {section === 'cronograma'     && <Cronograma checks={checks} onToggle={toggleCheck} />}
        {section === 'enxoval'        && <Enxoval checks={checks} onToggle={toggleCheck} />}
        {section === 'mala'           && <Mala checks={checks} onToggle={toggleCheck} />}
        {section === 'desenvolvimento' && <Desenvolvimento />}
        {section === 'biblioteca'     && <Biblioteca />}
        {section === 'planos'         && <Planos notes={notes} updateNote={updateNote} />}
      </main>

      <footer>
        Feito com ❤️ pelo seu amor, só para você, <strong>Mirely</strong> 🌸
      </footer>
    </>
  )
}

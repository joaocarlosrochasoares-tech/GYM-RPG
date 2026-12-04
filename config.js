/* ==========================================================================
   GYM RPG v4.0 — Configuração de Perfil: JOÃO
   Guarda este ficheiro como "config.js" no repositório GYM-RPG
   ========================================================================== */

window.PROFILE = {
  // Identidade e Tema
  theme: 'joao',
  subtitle: 'O Despertar do Titã',
  defaultName: 'João',
  isMidina: false,
  partnerUrl: 'https://joaocarlosrochasoares-tech.github.io/GYM-RPG-Lov/',

  accentHex: '#39ff88',
  accent2: '#16a34a',
  accentSoft: '#7dffb3',
  accentRgb: '57, 255, 136',

  // Chaves de Armazenamento (100% compatíveis com os teus dados atuais)
  storageKey: 'gymrpg5',
  imgKey: 'gymrpg-img',
  draftKey: 'gymrpg-draft',
  idbName: 'gymrpg-media',
  duoKey: 'gymrpg-duo-cfg',
  gCfgKey: 'gymrpg-g-cfg',
  gTokKey: 'gymrpg-gtok',
  gAccKey: 'gymrpg-gacc',
  gBaseKey: 'gymrpg-base',
  gLinkedPrefix: 'gymrpg-linked-',
  backupSyncKey: 'gymrpg-backup-sync',
  driveFile: 'gymrpg.json',
  exportPrefix: 'treinos-gym-rpg',

  // Perfil Base e Regras de Força / Arena
  defaultProfile: { kg: 98, cm: 184, age: 29 },
  lifts: { sup: 'Supino', agach: 'Agachamento', dead: 'Deadlift', hip: 'Hip Trust' },
  limits: { sup: 2.25, agach: 3, dead: 3.5, hip: 3.5 },
  maxRmReps: 10,
  hasProvas: true,
  specialCardioXP: true,

  // Multiplicadores da Arena (Cabo de Guerra)
  kmMult: 150,
  relBoost: 1,
  tugBounds: [26, 74],

  // Missões da Semana
  missionForceDays: ['Dia1', 'Dia2', 'Dia3', 'Dia4'],
  missionBonusDays: ['Dia 3.1', 'Corrida Fim de Semana'],
  missionLabels: [
    '3 treinos de força (Dia1–4)',
    '1 recorde pessoal',
    'Corrida / Dia 3.1 feito'
  ],

  // Plano de Treinos
  days: ['Dia1', 'Dia1.2', 'Dia2', 'Dia 2.1', 'Dia3', 'Dia 3.1', 'Dia4', 'Dia 4.1', 'Corrida Fim de Semana'],
  legacyDays: { 1: 'Dia1', 2: 'Dia2', 3: 'Dia3', 4: 'Dia4', 5: 'Dia 3.1' },
  plans: {
    'Dia1': ['SUPINO', 'DESEN. OMBRO/ARL. PRESS', 'ELEVAÇÃO LATERAL', 'TRICEP PULLEY OVERHEAD', 'FLEXÕES DIAMANTE', 'SALTAR CORDA'],
    'Dia1.2': ['ABDOMINAIS 1MIN/1MIN', 'FLEXÕES 2MIN/1MIN', 'BARRAS', 'PRANCHA'],
    'Dia2': ['REMADA CURVADA', 'TRAPEZIO', 'REMADA UNILAT./PULL DOWN', 'ROSCA BICEP SENTADO', 'ROSCA MARTELO SENTADO', 'BARRAS', 'SALTAR CORDA'],
    'Dia 2.1': ['SPRINTS 100M', 'BOX JUMP', 'SALTO COMPRIMENTO', 'TRAÇÃO'],
    'Dia3': ['AGACHAMENTO', 'FRONT SQUATS', 'LEG EXTENSION/BULGAROS', 'MESA FLEXORA', 'PANTURRILHA/ABDUT', 'SALTAR CORDA'],
    'Dia 3.1': ['COOPER', 'SERIES 400M', 'LUNGES'],
    'Dia4': ['DEADLIFT', 'SUPINO INCLINADO', 'REMADA SUPINADA', 'AFUNDOS/HipTrust', 'PRANCHA/ABDU', 'BARRAS', 'SALTAR CORDA'],
    'Dia 4.1': ['MARCHA'],
    'Corrida Fim de Semana': ['CORRIDA']
  },

  // Ranks e Fases do Avatar
  ranks: [
    [1, 'Recruta Franzino'],
    [11, 'Aspirante de Ferro'],
    [21, 'Aprendiz Definido'],
    [31, 'Atleta de Ginásio'],
    [41, 'Guerreiro Musculado'],
    [51, 'Gladiador Robusto'],
    [61, 'Gladiador de Elite'],
    [71, 'Campeão do Ferro'],
    [81, 'Titã'],
    [91, 'Colosso Fisiculturista']
  ],

  avatarBodyDiv: 8.5,
  avatarCover: false,
  avatarFilterBlue: false,
  videoTransform: 'scale(1.03) translateY(-7%)',

  avatarVideos: {
    1:  'media/f1_video.mp4',
    11: 'media/f2_video.mp4',
    21: 'media/f3_video.mp4',
    31: 'media/f4_video.mp4',
    41: 'media/f5_video.mp4',
    51: 'media/f6_video.mp4',
    61: 'media/f7_video.mp4',
    71: 'media/f8_video.mp4',
    81: 'media/f9_video.mp4',
    91: 'media/f10_video.mp4'
  },

  avatarStages: {
    1:  { frente: 'media/f1_frente.jpg',  costas: 'media/f1_costas.jpg' },
    11: { frente: 'media/f2_frente.jpg',  costas: 'media/f2_costas.jpg' },
    21: { frente: 'media/f3_frente.jpg',  costas: 'media/f3_costas.jpg' },
    31: { frente: 'media/f4_frente.jpg',  costas: 'media/f4_costas.jpg' },
    41: { frente: 'media/f5_frente.jpg',  costas: 'media/f5_costas.jpg' },
    51: { frente: 'media/f6_frente.jpg',  costas: 'media/f6_costas.jpg' },
    61: { frente: 'media/f7_frente.jpg',  costas: 'media/f7_costas.jpg' },
    71: { frente: 'media/f8_frente.jpg',  costas: 'media/f8_costas.jpg' },
    81: { frente: 'media/f9_frente.jpg',  costas: 'media/f9_costas.jpg' },
    91: { frente: 'media/f10_frente.jpg', costas: 'media/f10_costas.jpg' }
  },

  // Coordenadas do Scanner Muscular
  muscleZones: {
    frente: [
      { id: 'ombros',     n: 'Ombros',        pts: [[72, 76, 14], [128, 76, 14]] },
      { id: 'peito',      n: 'Peito',         pts: [[86, 86, 15], [114, 86, 15]] },
      { id: 'biceps',     n: 'Bíceps',        pts: [[67, 102, 11], [133, 102, 11]] },
      { id: 'core',       n: 'Core / Abdómen', pts: [[100, 114, 17]] },
      { id: 'quadriceps', n: 'Quadríceps',    pts: [[84, 184, 20], [116, 184, 20]] }
    ],
    costas: [
      { id: 'ombros',  n: 'Ombros (Post.)',   pts: [[72, 76, 14], [128, 76, 14]] },
      { id: 'costas',  n: 'Costas / Dorsais', pts: [[84, 92, 17], [116, 92, 17]] },
      { id: 'triceps', n: 'Tríceps',          pts: [[67, 102, 11], [133, 102, 11]] },
      { id: 'lombar',  n: 'Lombar',           pts: [[100, 122, 15]] },
      { id: 'gluteos', n: 'Glúteos',          pts: [[86, 152, 16], [114, 152, 16]] },
      { id: 'isquios', n: 'Isquiotibiais',    pts: [[84, 190, 17], [116, 190, 17]] },
      { id: 'gemeos',  n: 'Gémeos',           pts: [[84, 238, 13], [116, 238, 13]] }
    ]
  },

  // Conquistas
  achievements: {
    liftThresholds: [40, 60, 80, 100, 140, 180, 220],
    liftRanks: ['Iniciado', 'Aprendiz', 'Resistente', 'Centurião', 'Titã', 'Colosso', 'Deus do Ferro'],
    volTiers: [
      [10, '10 Toneladas'],
      [50, '50 Toneladas'],
      [100, 'Centena de Ferro'],
      [500, '500 Toneladas'],
      [1e3, 'Liga de Ferro'],
      [1e4, 'Aço Infinito'],
      [1e6, 'Megatonelada']
    ],
    secrets: [
      ['Trio de Aço', 'Supino + Agachamento + Deadlift somam 500 kg de 1RM', s => s.b.sup + s.b.agach + s.b.dead >= 500],
      ['Totalista de Elite', 'Os 3 grandes somam 700 kg de 1RM', s => s.b.sup + s.b.agach + s.b.dead >= 700],
      ['Supino 1,5×', 'Supino de 1,5× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.sup >= 1.5 * D.p.kg],
      ['Agachamento 2×', 'Agachamento de 2× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.agach >= 2 * D.p.kg],
      ['Deadlift 2,5×', 'Deadlift de 2,5× o peso corporal', s => typeof D !== 'undefined' && D.p.kg && s.b.dead >= 2.5 * D.p.kg],
      ['Sessão Titânica', '10 toneladas numa só sessão', s => s.mv >= 1e4],
      ['Semana Completa', '5 dias de treino diferentes na mesma semana', s => s.full],
      ['Maratona de Ferro', '30 séries numa só sessão', s => s.ms >= 30]
    ]
  }
};

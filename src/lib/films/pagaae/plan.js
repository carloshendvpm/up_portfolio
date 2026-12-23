export const plan = {
  scenes: [
    { id: 'hook', set: 'verde', note: 'A mensagem difícil, escrita e apagada', cam: { zoom: 1 }, things: [
      { id: 'fundo', label: 'Balão verde', kind: 'circle', at: [1500, 640, 1130, 1400], color: 'mid', depth: 1 },
      { id: 'frente', label: 'Balão amarelo', kind: 'circle', at: [1690, 960, 420, 520], y: [[0, 990, 'outBack'], [1.05, 930]], color: 'main', depth: -.1 } ] },
    { id: 'name', set: 'amarelo', note: 'O balão encolhe e vira a logo', cam: { zoom: 1 }, things: [
      { id: 'fundo', label: 'Balão dourado', kind: 'circle', at: [1560, 700, 1240, 1536], x: [[0, 1760, 'outCubic'], [1.05, 1560]], color: 'gold', depth: 1 } ] },
    { id: 'home', set: 'verde2', note: 'A tela Início inteira, depois de perto', cam: { zoom: [[0, 1], [1.575, 1, 'inOutCubic'], [2.363, 1.583]], x: [[0, 0], [1.575, 0, 'inOutCubic'], [2.363, 126]], y: [[0, 0], [1.575, 0, 'inOutCubic'], [2.363, -48]] }, things: [
      { id: 'fundo', label: 'Balão amarelo', kind: 'circle', at: [1720, 250, 760, 942], color: 'main', depth: .8 },
      { id: 'lado', label: 'Balão verde', kind: 'circle', at: [120, 860, 800, 991], color: 'mid', depth: .8 } ] },
    { id: 'charge', set: 'papel', note: 'O atraso somando no aluguel do Rafael', cam: { zoom: 1 }, things: [
      { id: 'fundo', label: 'Balão claro', kind: 'circle', at: [1500, 760, 960, 1190], x: [[0, 1660, 'outCubic'], [1.05, 1500]], color: 'sage', depth: 1 } ] },
    { id: 'msg', set: 'verde3', note: 'O lembrete chega', cam: { zoom: 1 }, things: [
      { id: 'fundo', label: 'Balão escuro', kind: 'circle', at: [420, 520, 1240, 1536], y: [[0, 640, 'outCubic'], [1.05, 520]], color: 'ground', depth: 1 } ] },
    { id: 'paid', set: 'amarelo2', note: 'Registra e carimba', cam: { zoom: 1 }, things: [
      { id: 'fundo', label: 'Balão dourado', kind: 'circle', at: [1640, 560, 860, 1066], color: 'gold', depth: 1 } ] },
    { id: 'end', set: 'verde4', note: 'Logo e frase', cam: { zoom: 1 }, things: [
      { id: 'fundo', label: 'Balão verde', kind: 'circle', at: [960, 600, 1500, 1858], size: [[0, .92, 'outCubic'], [1.05, 1]], color: 'mid', depth: 1 } ] } ] };

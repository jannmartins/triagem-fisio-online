// Cole este código em: planilha "Contatos do quiz | Minha Fisio Online" > Extensões > Apps Script
// Depois: Implantar > Nova implantação > App da Web > Executar como: Eu > Quem pode acessar: Qualquer pessoa

function doPost(e) {
  var p = e.parameter;
  if (p.site) return ContentService.createTextOutput('ok'); // campo invisível preenchido = robô

  var aba = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Contatos');
  aba.appendRow([
    new Date(), limpa(p.nome), "'" + limpa(p.whatsapp), limpa(p.resultado),
    limpa(p.sinto), limpa(p.tempo), limpa(p.atrapalha), limpa(p.tentou), limpa(p.momento), 'A chamar'
  ]);

  MailApp.sendEmail(
    Session.getEffectiveUser().getEmail(),
    'Novo contato no quiz: ' + limpa(p.nome),
    limpa(p.nome) + ' (' + limpa(p.whatsapp) + ')\n' +
    'Resultado: ' + limpa(p.resultado) + '\n' +
    'Sente: ' + limpa(p.sinto) + ' há ' + limpa(p.tempo) + '\n' +
    'Momento: ' + limpa(p.momento)
  );
  return ContentService.createTextOutput('ok');
}

// Corta textos longos e impede que alguém digite uma fórmula na planilha
function limpa(v) {
  v = String(v || '').slice(0, 500);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

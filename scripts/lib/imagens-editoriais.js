// Política da rubrica para fotografias documentais. Cada ficha é revista na página
// do ficheiro original. A lista associa o nome público ao endereço da licença.
const licencas = new Map([
  ...["2.0", "3.0", "4.0"].map((v) => ["CC BY " + v, "https://creativecommons.org/licenses/by/" + v + "/"]),
  ["CC0 1.0", "https://creativecommons.org/publicdomain/zero/1.0/"]
]);

function validarImagemEditorial(foto) {
  const d = foto.direitos;
  const erro = (motivo) => { throw new Error(foto.src + ": " + motivo); };
  if (!d || d.estado !== "verificada") erro("direitos de utilização por verificar");
  for (const campo of ["autor", "fonte", "licenca", "urlLicenca", "alteracoes", "verificadaEm"]) {
    if (typeof d[campo] !== "string" || !d[campo].trim()) erro("falta " + campo);
  }
  if (!/^https:\/\//.test(d.fonte) || !/^https:\/\//.test(d.urlLicenca)) erro("endereço de origem ou licença inválido");
  if (d.tipo === "fotografia") {
    if (licencas.get(d.licenca) !== d.urlLicenca) erro("licença sem condições de reutilização implementadas");
  } else if (d.tipo !== "demonstracao-ia" || d.licenca !== "Original gerado por IA") {
    erro("origem da imagem desconhecida");
  }
}

module.exports = { validarImagemEditorial };

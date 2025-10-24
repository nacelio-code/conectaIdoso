const btn = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

btn.addEventListener('click', () => {
  const nota1 = parseFloat(document.getElementById('nota1').value) || 0;
  const nota2 = parseFloat(document.getElementById('nota2').value) || 0;
  const nota3 = parseFloat(document.getElementById('nota3').value) || 0;
  
  const media = ((nota1 + nota2 + nota3) / 3).toFixed(2);
  let status = media >= 6 ? "Aprovado" : "Reprovado";
  
  resultado.textContent = `Média: ${media} → ${status}`;
});

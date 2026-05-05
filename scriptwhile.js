const formulario = document.getElementById("formulario");

if (formulario) {
  formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const limiteTabla = parseInt(document.getElementById("numero").value);
    const limiteMultiplicacion = parseInt(document.getElementById("limite").value);

    let salida = '';
    let tabla = 1;

    while (tabla <= limiteTabla) {
      salida += '<h3>Tabla del ' + tabla + '</h3>';

      let multiplicacion = 1;

      while (multiplicacion <= limiteMultiplicacion) {
        let resultado = tabla * multiplicacion;
        salida += '<p>' + tabla + ' x ' + multiplicacion + ' = ' + resultado + '</p>';
        multiplicacion++;
      }

      salida += '<br>';
      tabla++;
    }

    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.innerHTML = salida;
  });
}
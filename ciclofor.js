const formulario = document.getElementById("formulario");

if (formulario) {
    formulario.addEventListener('submit', function(event) {
        event.preventDefault();
        const  numero = document.getElementById("numero").Value;
        const numero2 = document.getElementById("limite").value;
        let salida = '';
        
        for (let i = 1; i <= numero; i++) {
            salida += '<h3>Tabla del '+i +'</h3'
            for  (let j = 1; j <= numero2; j++) {
                let resultado = i + j;
                salida += '<p>' + i + ' X ' + resultado + '</p>'
            }
            salida += '<br>'
        }
        const resultadoDiv = document.getElementById('resultado');
        resultadoDiv.innerHTML = salida;
    });
}
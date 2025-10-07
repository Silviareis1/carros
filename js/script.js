document.addEventListener('DOMContentLoaded', () => {
    const mostrarImparesBtn = document.getElementById('mostrarImparesBtn');
    const resultado = document.getElementById('resultado');

    mostrarImparesBtn.addEventListener('click', () => {
        let impares = []; // Cria um array vazio para armazenar os números ímpares

        // Laço de repetição para percorrer os números de 1 a 50
        for (let i = 1; i <= 50; i++) {
            // Usa o operador de módulo (%) para verificar se o número é ímpar
            // Um número é ímpar se o resto da divisão por 2 for 1
            if (i % 2 !== 0) {
                // Se for ímpar, adiciona o número ao array
                impares.push(i);
            }
        }

        // Converte o array em uma string separada por vírgulas e exibe na tela
        // O método .join(', ') transforma um array em uma única string.
        // Ele une todos os elementos do array, usando a string que você passa como argumento como um "separador" entre cada elemento.
        // Por exemplo: se o array for [1, 3, 5], .join(', ') o transforma em "1, 3, 5".
        // Se não passarmos nada, o padrão é a vírgula: .join() vira "1,3,5".
        // Se passarmos aspas vazias .join('') vira "135".
        resultado.textContent = `Números ímpares: ${impares.join(', ')}`;
        resultado.style.color = "green";
    });
});
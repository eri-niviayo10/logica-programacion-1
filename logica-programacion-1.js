function analizarYOrdenar() {
    const num1 = Number(prompt("Ingresa el PRIMER número:"));
    const num2 = Number(prompt("Ingresa el SEGUNDO número:"));
    const num3 = Number(prompt("Ingresa el TERCER número:"));



    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        console.error("ERROR: Una o más entradas no son números efectivos.");
        document.body.innerHTML += "<h2>ERROR: Por favor, ingresa solo números.</h2>";
        return; 
    }

    if (num1 === num2 && num2 === num3) {
        const mensajeIguales = `¡Excuse me, I need your attention.! Los tres números son iguales: ${num1}`;
        console.log(mensajeIguales);
        document.body.innerHTML += `<h3>${mensajeIguales}</h3>`;
        return;
    }


    let mayor, centro, menor;

    if (num1 >= num2 && num1 >= num3) {
        mayor = num1;
        if (num2 >= num3) {
            centro = num2;
            menor = num3;
        } else {
            centro = num3;
            menor = num2;
        }
    }



    else if (num2 >= num1 && num2 >= num3) {
        mayor = num2;
        if (num1 >= num3) {
            centro = num1;
            menor = num3;
        } else {
            centro = num3;
            menor = num1;
        }
    }



    else {
        mayor = num3;
        if (num1 >= num2) {
            centro = num1;
            menor = num2;
        } else {
            centro = num2;
            menor = num1;
        }
    }


    const salidaMayorMenor = `${mayor}, ${centro}, ${menor}`;
    const salidaMenorMayor = `${menor}, ${centro}, ${mayor}`
    console.log("--- Resultados del Análisis ---");
    console.log(`Ordenados de Mayor a Menor: ${salidaMayorMenor}`);
    console.log(`Ordenados de Menor a Mayor: ${salidaMenorMayor}`);


    //! mostrar en el DOM 

    const resultadosHTML = `
        <h3>Números Analizados: ${num1}, ${num2}, ${num3}</h3>
        <p>De **Mayor a Menor**: ${salidaMayorMenor}</p>
        <p>De **Menor a Mayor**: ${salidaMenorMayor}</p>
        `;
    document.body.innerHTML += resultadosHTML;
}

analizarYOrdenar();


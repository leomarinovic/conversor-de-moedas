const convertButton = document.querySelector('.convertButton');
const currencySelect = document.querySelector('.currency-select');

function convertValues() {
    const inputInicialValue = document.querySelector('.input-inicial').value
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert'); //valor real
    const currencyValueConverted = document.querySelector('.currency-value'); // Outras moedas

    const dolarToday = 5.30;
    const euroToday = 6.28;

    const convertedValue = inputInicialValue / dolarToday;

    if (currencySelect.value == 'dolar') { // Se o select estiver selecionado o valor de dolar, entre aqui
        currencyValueConverted.innerHTML = new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'

        }).format(inputInicialValue / dolarToday)
    };

    if (currencySelect.value == 'euro') { // Se o select estiver selecionado o valor de euro, entre aqui
        currencyValueConverted.innerHTML = new Intl.NumberFormat('de-DE', {
            style: 'currency',
            currency: 'EUR'

        }).format(inputInicialValue / euroToday)
    };


    currencyValueToConvert.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(inputInicialValue);
}


function changeCurrency() {
    const currencyName = document.getElementById('currency-name');
    const currencyImage = document.querySelector('.currency-img');

    if (currencySelect.value == 'dolar') {
        currencyName.innerHTML = 'Dólar Americano';
        currencyImage.src = './assets/dollar.png'
    }

    if (currencySelect.value == 'euro') {
        currencyName.innerHTML = 'Euro'
        currencyImage.src = './assets/euro.png'
    }
    convertValues()
}

currencySelect.addEventListener('change', changeCurrency);
convertButton.addEventListener('click', convertValues);
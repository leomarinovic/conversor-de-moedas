const convertButton = document.querySelector('.convertButton');
const currencySelect = document.querySelector('.currency-select');
const firstCurrencySelect = document.querySelector('.first-currency-select')

const currencyData = {
    'real': { rate: 1.00, symbol: 'R$', name: 'Real Brasileiro', code: 'BRL', locale: 'pt-BR' },
    'dolar': { rate: 5.30, symbol: 'US$', name: 'Dólar Americano', code: 'USD', locale: 'en-US' },
    'euro': { rate: 6.28, symbol: '€', name: 'Euro', code: 'EUR', locale: 'de-DE' },
    'libra': { rate: 7.21, symbol: '£', name: 'Libra', code: 'GBP', locale: 'en-GB' },
    'bitcoin': { rate: 601789.75, symbol: '₿', name: 'Bitcoin', code: 'BTC', locale: 'en-US' }
}

function convertValues() {
    const inputValue = parseFloat(document.querySelector('.input-inicial').value);
    const fromCurrency = firstCurrencySelect.value;
    const toCurrency = currencySelect.value;
    const currencyValueToConvert = document.querySelector('.currency-value-to-convert');
    const currencyValueConverted = document.querySelector('.currency-value');

    // Validação de entrada: se o valor não for um número válido, exibe "0"
    if (isNaN(inputValue)) {
        currencyValueToConvert.innerHTML = new Intl.NumberFormat(currencyData[fromCurrency].locale, {
            style: 'currency',
            currency: currencyData[fromCurrency].code
        }).format(0); // Exibe 0 formatado

        currencyValueConverted.innerHTML = new Intl.NumberFormat(currencyData[toCurrency].locale, {
            style: 'currency',
            currency: currencyData[toCurrency].code
        }).format(0); // Exibe 0 formatado

        return; // Retorna para não continuar a conversão
    }

    // Se as moedas forem iguais, avisa e para a conversão
    if (fromCurrency === toCurrency) {
        alert('As moedas não podem ser iguais!');
        return;
    }

    const valueInReais = inputValue * currencyData[fromCurrency].rate;
    const convertedValue = valueInReais / currencyData[toCurrency].rate;

    currencyValueToConvert.innerHTML = new Intl.NumberFormat(currencyData[fromCurrency].locale, {
        style: 'currency',
        currency: currencyData[fromCurrency].code
    }).format(inputValue);

    currencyValueConverted.innerHTML = new Intl.NumberFormat(currencyData[toCurrency].locale, {
        style: 'currency',
        currency: currencyData[toCurrency].code
    }).format(convertedValue);
}
function changeCurrency() {
    const firstCurrencyName = document.querySelector('.currency');
    const currencyName = document.getElementById('currency-name');
    const currencyImage = document.querySelector('.currency-img');
    const firstCurrencyImage = document.querySelector('.currency-box img');

    const fromCurrency = firstCurrencySelect.value;
    const toCurrency = currencySelect.value;

    firstCurrencyName.textContent = currencyData[fromCurrency].name;
    firstCurrencyImage.src = `./assets/${fromCurrency}.png`;

    currencyName.textContent = currencyData[toCurrency].name;
    currencyImage.src = `./assets/${toCurrency}.png`;

    convertValues();
}

firstCurrencySelect.addEventListener('change', changeCurrency);
currencySelect.addEventListener('change', changeCurrency);
convertButton.addEventListener('click', convertValues);

document.querySelector('.input-inicial').value = 1;
changeCurrency();
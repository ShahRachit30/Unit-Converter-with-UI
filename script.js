const units = {
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.344
};

const inputVal = document.getElementById('input-value');
const fromUnit = document.getElementById('from-unit');
const toUnit = document.getElementById('to-unit');
const resultText = document.getElementById('result-text');
const swapBtn = document.getElementById('swap-btn');

function updateConversion() {
    const val = parseFloat(inputVal.value);
    if (isNaN(val)) {
        resultText.innerText = 'Invalid Input';
        return;
    }
    
    const fromFactor = units[fromUnit.value];
    const toFactor = units[toUnit.value];
    
    const result = (val * fromFactor) / toFactor;
    
    // Formatting the output
    const formatted = new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 10
    }).format(result);
    
    resultText.innerText = `${formatted} ${toUnit.value}`;
}

inputVal.addEventListener('input', updateConversion);
fromUnit.addEventListener('change', updateConversion);
toUnit.addEventListener('change', updateConversion);

swapBtn.addEventListener('click', () => {
    const temp = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = temp;
    updateConversion();
});

// Initial update
updateConversion();

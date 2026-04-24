let balance = 0;

function startBank() {
    balance = parseFloat(document.getElementById('initial-balance').value) || 0;
    document.getElementById('login-card').classList.add('hidden');
    document.getElementById('bank-card').classList.remove('hidden');
    updateDisplay();
}

function updateBalance(type) {
    let amount = parseFloat(document.getElementById('amount').value) || 0;
    let history = document.getElementById('history');
    
    if (type === 'deposit') {
        balance += amount;
        history.innerHTML += `<li>Depósito: + R$ ${amount.toFixed(2)}</li>`;
    } else if (type === 'withdraw') {
        balance -= amount;
        history.innerHTML += `<li>Saque: - R$ ${amount.toFixed(2)}</li>`;
    }
    updateDisplay();
}

function updateDisplay() {
    document.getElementById('display-balance').innerText = `R$ ${balance.toFixed(2)}`;
}
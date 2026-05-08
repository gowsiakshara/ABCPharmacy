//async function loadMedicines() {
//    const response = await fetch('/api/medicines');
//    const medicines = await response.json();

//    const tbody = document.querySelector('#medicineTable tbody');
//    tbody.innerHTML = '';

//    medicines.forEach(m => {
//        const row = document.createElement('tr');

//        row.innerHTML = `
//            <td>${m.fullName}</td>
//            <td>${m.expiryDate.substring(0,10)}</td>
//            <td>${m.quantity}</td>
//            <td>${m.price.toFixed(2)}</td>
//            <td>${m.brand}</td>
//        `;

//        tbody.appendChild(row);
//    });
//}

//loadMedicines();


async function loadMedicines() {

    const response = await fetch('/api/medicines');
    const medicines = await response.json();

    const search = document.getElementById('search').value.toLowerCase();

    const tbody = document.querySelector('#medicineTable tbody');

    tbody.innerHTML = '';

    medicines
        .filter(m => (m.fullName || '').toLowerCase().includes(search))
        .forEach(m => {

            const row = document.createElement('tr');

            const expiryDate = new Date(m.expiryDate);
            const today = new Date();

            const daysLeft = Math.ceil(
                (expiryDate - today) / (1000 * 60 * 60 * 24)
            );

            if (daysLeft < 30) {
                row.classList.add('expiry');
            }
            else if (m.quantity < 10) {
                row.classList.add('lowstock');
            }

            row.innerHTML = `
                <td>${m.fullName}</td>
                <td>${m.expiryDate.substring(0, 10)}</td>
                <td>${m.quantity}</td>
                <td>${m.price.toFixed(2)}</td>
                <td>${m.brand}</td>
            `;

            tbody.appendChild(row);
        });
}

document.getElementById('search')
    .addEventListener('input', loadMedicines);

loadMedicines();


async function addMedicine() {


    if (document.getElementById('fullName').value == '' || document.getElementById('fullName').value == null || document.getElementById('fullName').value == "0") {
        alert('Enter Medicine Name...!');
        return;
    }
    if (document.getElementById('notes').value == '' || document.getElementById('notes').value == null || document.getElementById('notes').value == "0") {
        alert('Enter Notes...!');
        return;
    }
    if (document.getElementById('expiryDate').value == '' || document.getElementById('expiryDate').value == null || document.getElementById('expiryDate').value == "0") {
        alert('Enter Expiry Date...!');
        return;
    }
    if (document.getElementById('quantity').value == '' || document.getElementById('quantity').value == null || document.getElementById('quantity').value == "0") {
        alert('Enter Quantity...!');
        return;
    }
    if (document.getElementById('price').value == '' || document.getElementById('price').value == null || document.getElementById('price').value == "0") {
        alert('Enter Price...!');
        return;
    }
    if (document.getElementById('brand').value == '' || document.getElementById('brand').value == null || document.getElementById('brand').value == "0") {
        alert('Enter Brand...!');
        return;
    }

    const fullName = document.getElementById('fullName').value.trim();

    if (!fullName) {
        return;
    }

    const medicine = {
        fullName: fullName,
        notes: document.getElementById('notes').value,
        expiryDate: document.getElementById('expiryDate').value,
        quantity: parseInt(document.getElementById('quantity').value) || 0 ,
        price: parseFloat(document.getElementById('price').value) || 0,
        brand: document.getElementById('brand').value
    };

    await fetch('/api/medicines', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(medicine)
    });

    loadMedicines();
}
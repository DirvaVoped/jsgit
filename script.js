const cars = [
    { brand: 'Toyota', year: 2015, plate: 'ABC-123' },
    { brand: 'Ford', year: 2018, plate: 'XYZ-456' },
    { brand: 'Tesla', year: 2021, plate: 'TES-789' }
  ];
  
  const tbody = document.getElementById('car-table-body');
  
  cars.map((car, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${car.brand}</td>
      <td>${car.year}</td>
      <td>${car.plate}</td>
    `;
    // késleltetett megjelenítés
    setTimeout(() => {
      row.classList.add('visible');
      tbody.appendChild(row);
    }, index * 500);
  });
  
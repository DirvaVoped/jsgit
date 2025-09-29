const cars = [
    { brand: 'Toyota', year: 2015, plate: 'ABC-123' },
    { brand: 'Ford', year: 2018, plate: 'XYZ-456' },
    { brand: 'Tesla', year: 2021, plate: 'TES-789' }
  ];
  
  const tableRows = cars.map(car => `
    <tr>
      <td>${car.brand}</td>
      <td>${car.year}</td>
      <td>${car.plate}</td>
    </tr>
  `);
  
  console.log("HTML sorok:", tableRows.join(''));
  
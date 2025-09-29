const celsiusTemperatures = [0, 10, 20, 25, 30, 35, 40];

const fahrenheitTemperatures = celsiusTemperatures.map(c => (c * 9/5) + 32);

console.log("Fahrenheit értékek:", fahrenheitTemperatures);

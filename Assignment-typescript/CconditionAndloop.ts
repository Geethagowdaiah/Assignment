type Employee = {
  name: string;
  baseSalary: number;
  experience: number;
  rating: number;
};
const employees: Employee[] = [
  { name: "Alice Johnson", baseSalary: 75000, experience: 5.1, rating: 4.2 },
  { name: "Bob Smith", baseSalary: 68000, experience: 3.2, rating: 3.8 },
  { name: "Carol Davis", baseSalary: 82000, experience: 7.1, rating: 4.5 },
  { name: "David Brown", baseSalary: 90000, experience: 10.2, rating: 2.5 },
  { name: "Eva Green", baseSalary: 60000, experience: 2.4, rating: 3.5 },
];

const hikeMap: Map<string, number> = new Map();

employees.forEach(emp => {
  let variablePayPercent = 0;
  let bonus = 0;

  // Rating-based calculation
  if (emp.rating >= 4.0) {
    variablePayPercent = 15;
    bonus = 1500;
  } else if (emp.rating >= 3.0) {
    variablePayPercent = 10;
    bonus = 1200;
  } else {
    variablePayPercent = 3;
    bonus = 300;
  }

  // Experience-based reward
  const reward = emp.experience >= 5 ? 5000 : 0;

  const hike =
    (emp.baseSalary * variablePayPercent) / 100 +
    bonus +
    reward;

  const hikePercentage = (hike / emp.baseSalary) * 100;

  hikeMap.set(emp.name, Number(hikePercentage.toFixed(2)));
});

// Print results
hikeMap.forEach((value, key) => {
  console.log(`Employee: ${key}, Hike Percentage: ${value}%`);
});
const organization = {
  engineering: [{ name: "Alice", salary: 90000 }, { name: "Bob", salary: 80000 }],
  marketing: [{ name: "Charlie", salary: 60000 }],
  sales: [{ name: "David", salary: 75000 }, { name: "Eve", salary: 85000 }]
};

// Total payroll (Object.values)
const totalPayroll = Object.values(organization)
.flat()
.reduce((sum, emp) => sum + emp.salary, 0);

// Department averages (Object.entries)
let avgByDept = {};

for (let [dept, employees] of Object.entries(organization)) {

    let sum = 0;

    for (let emp of employees) {
        sum += emp.salary;
    }


    avgByDept[dept] = sum / employees.length;
}


console.log(totalPayroll);
console.log(avgByDept);

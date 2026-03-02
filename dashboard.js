// Calculate total employees
const totalEmployees = employees.length;
document.getElementById("totalEmployees").innerText = totalEmployees;

// Calculate total departments
const departments = [...new Set(employees.map(emp => emp.dept))];
document.getElementById("totalDepartments").innerText = departments.length;

// Calculate average salary
const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
const avgSalary = totalEmployees > 0 ? (totalSalary / totalEmployees).toFixed(2) : 0;
document.getElementById("totalSalary").innerText = avgSalary;

// Prepare data for chart (employees per department)
const deptCount = {};
employees.forEach(emp => {
  deptCount[emp.dept] = (deptCount[emp.dept] || 0) + 1;
});

// Department Bar Chart
const ctxDept = document.getElementById('deptChart').getContext('2d');
new Chart(ctxDept, {
    type: 'bar',
    data: {
        labels: Object.keys(deptCount),
        datasets: [{
            label: 'Employees per Department',
            data: Object.values(deptCount),
            backgroundColor: '#1abc9c'
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                precision: 0
            }
        }
    }
});

// Create Salary Circle (Doughnut)
const salaryCard = document.getElementById('totalSalaryCard');

// Create canvas dynamically
const canvas = document.createElement('canvas');
canvas.id = "salaryChart";
salaryCard.appendChild(canvas);

const ctxSalary = canvas.getContext('2d');
new Chart(ctxSalary, {
    type: 'doughnut',
    data: {
        labels: ['Average Salary'],
        datasets: [{
            data: [avgSalary, 100000 - avgSalary], // 100000 is max reference, adjust as needed
            backgroundColor: ['#1abc9c', '#e0e0e0'],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        cutout: '70%',
        plugins: {
            tooltip: { enabled: false },
            legend: { display: false },
            beforeDraw: function(chart) {
                var width = chart.width,
                    height = chart.height,
                    ctx = chart.ctx;
                ctx.restore();
            }
        }
    }
});

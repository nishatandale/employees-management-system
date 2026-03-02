// employee.js

let employees = JSON.parse(localStorage.getItem("employees")) || [];
let table = document.getElementById("empTable");

function loadEmployees() {
  table.innerHTML = "";

  employees.forEach((emp, index) => {
    let row = `
      <tr>
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.dept}</td>
        <td>${emp.salary}</td>
        <td>
  <a href="editpage.html?index=${index}">Edit</a>
  <button onclick="deleteEmployee(${index})">Delete</button>
</td>

        
      </tr>
    `;
    table.innerHTML += row;
  });
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  localStorage.setItem("employees", JSON.stringify(employees));
  loadEmployees();
}

loadEmployees();

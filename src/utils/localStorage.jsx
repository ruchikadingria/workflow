const employees = [];

const admin = [
  {
    id: 1,
    firstName: "Suresh",
    email: "admin@me.com",
    password: "123"
  }
];

export const setLocalStorage = () => {
  const existingEmployees = localStorage.getItem("employees");
  const existingAdmin = localStorage.getItem("admin");

  if (!localStorage.getItem("employeesInitialized")) {
    localStorage.setItem("employees", JSON.stringify(employees));
    localStorage.setItem("employeesInitialized", "true");
  } else if (!existingEmployees) {
    localStorage.setItem("employees", JSON.stringify(employees));
  }

  if (!existingAdmin) {
    localStorage.setItem("admin", JSON.stringify(admin));
  }
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return { employees, admin };
};

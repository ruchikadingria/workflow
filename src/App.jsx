import React, { useContext, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage } from './utils/localStorage'
import Notification from './components/Other/Notification'
import { AuthContext } from './context/AuthContext'

const getSavedSession = () => {
  try {
    return JSON.parse(localStorage.getItem('loggedInUser'))
  } catch {
    localStorage.removeItem('loggedInUser')
    return null
  }
}

const App = () => {
  const [savedSession] = useState(getSavedSession)
  const [user, setUser] = useState(savedSession?.role || null)
  const [loggedInUserData, setLoggedInUserData] = useState(savedSession?.data || null)
  const { showNotification, updateEmployees } = useContext(AuthContext)

  const handleLogin = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase()
    const { admin = [], employees = [] } = getLocalStorage()
    const adminUser = admin?.find(
      account => account.email.toLowerCase() === normalizedEmail && account.password === password
    )

    if (adminUser) {
      setUser('admin')
      setLoggedInUserData({ email: adminUser.email })
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: { email: adminUser.email } }))
      showNotification({ message: 'Logged in as Admin.', type: 'success' })
    } else {
      const employee = employees?.find(
        e => e.email.toLowerCase() === normalizedEmail && e.password === password
      )

      if (employee) {
        setUser('employee')
        // keep full employee for backwards compatibility but we will
        // always re-read fresh data from localStorage using email
        setLoggedInUserData({ email: employee.email })
        localStorage.setItem(
          'loggedInUser',
          JSON.stringify({ role: 'employee', data: { email: employee.email } })
        )
        const newCount = employee.taskCount?.newTask ?? employee.tasks?.filter(t => t.newTask).length ?? 0
        if (newCount > 0) {
          showNotification({
            message: newCount === 1 ? 'You have 1 new task assigned.' : `You have ${newCount} new tasks assigned.`,
            type: 'success'
          })
        } else {
          showNotification({
            message: 'Welcome back!',
            type: 'info'
          })
        }
      } else {
        alert("Invalid credentials")
      }
    }
  }

  const handleRegister = (firstName, email, password) => {
    const normalizedEmail = email.trim().toLowerCase()
    const normalizedName = firstName.trim()
    const storedData = getLocalStorage()
    const employees = storedData.employees || []
    const admin = storedData.admin || []
    const emailExists = employees.some(employee => employee.email.toLowerCase() === normalizedEmail)
      || admin.some(adminUser => adminUser.email.toLowerCase() === normalizedEmail)

    if (emailExists) {
      return { success: false, message: 'An account with this email already exists.' }
    }

    const newEmployee = {
      id: employees.reduce((highestId, employee) => Math.max(highestId, employee.id || 0), 0) + 1,
      firstName: normalizedName,
      email: normalizedEmail,
      password,
      taskCount: { active: 0, newTask: 0, completed: 0, failed: 0 },
      tasks: []
    }
    const updatedEmployees = [...employees, newEmployee]

    updateEmployees(updatedEmployees)
    setUser('employee')
    setLoggedInUserData({ email: newEmployee.email })
    localStorage.setItem(
      'loggedInUser',
      JSON.stringify({ role: 'employee', data: { email: newEmployee.email } })
    )
    showNotification({ message: 'Account created successfully.', type: 'success' })

    return { success: true }
  }


  let employeeData = null
  if (user === 'employee' && loggedInUserData?.email) {
    const { employees } = getLocalStorage()
    if (employees) {
      employeeData = employees.find(e => e.email === loggedInUserData.email) || null
    }
  }

  return (
    <>
      <Notification />
      {!user && <Login handleLogin={handleLogin} handleRegister={handleRegister} />}
      {user === 'admin'
        ? <AdminDashboard changeUser={setUser} adminEmail={loggedInUserData?.email} />
        : (user === 'employee' && employeeData
          ? <EmployeeDashboard changeUser={setUser} data={employeeData} />
          : null)}
    </>
  )
}

export default App

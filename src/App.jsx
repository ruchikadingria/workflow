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
  const { employees: currentEmployees = [], admin: currentAdmins = [] } = getLocalStorage()
  const sessionIsValid = savedSession?.role === 'admin'
    ? currentAdmins.some(account => account.email === savedSession.data?.email)
    : savedSession?.role === 'employee'
      ? currentEmployees.some(employee => employee.email === savedSession.data?.email)
      : false
  const [user, setUser] = useState(sessionIsValid ? savedSession.role : null)
  const [loggedInUserData, setLoggedInUserData] = useState(sessionIsValid ? savedSession.data : null)
  const { showNotification } = useContext(AuthContext)

  const handleLogin = (email, password, role) => {
    const normalizedEmail = email.trim().toLowerCase()
    const { admin = [], employees = [] } = getLocalStorage()
    const adminUser = role === 'admin' && admin?.find(
      account => account.email.toLowerCase() === normalizedEmail && account.password === password
    )

    if (adminUser) {
      setUser('admin')
      setLoggedInUserData({ email: adminUser.email })
      localStorage.setItem('loggedInUser', JSON.stringify({ role: 'admin', data: { email: adminUser.email } }))
      showNotification({ message: 'Logged in as Admin.', type: 'success' })
    } else if (role === 'employee') {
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
      } else alert('Invalid employee credentials.')
    } else {
      alert('Invalid admin credentials.')
    }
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
      {!user && <Login handleLogin={handleLogin} />}
      {user === 'admin'
        ? <AdminDashboard changeUser={setUser} adminEmail={loggedInUserData?.email} />
        : (user === 'employee' && employeeData
          ? <EmployeeDashboard changeUser={setUser} data={employeeData} />
          : null)}
    </>
  )
}

export default App

import React, { useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/localStorage'
import { AuthContext } from './AuthContext'

const AuthProvider = ({ children }) => {

    const [initialData] = useState(() => {
        setLocalStorage()
        return getLocalStorage()
    })
    const [employees, setEmployees] = useState(initialData.employees || [])
    const [admin, setAdmin] = useState(initialData.admin || [])
    const [notification, setNotification] = useState(null)

    const updateEmployees = (updatedEmployees) => {
        setEmployees(updatedEmployees)
        localStorage.setItem('employees', JSON.stringify(updatedEmployees))
    }

    const updateAdmins = (updatedAdmins) => {
        setAdmin(updatedAdmins)
        localStorage.setItem('admin', JSON.stringify(updatedAdmins))
    }

    const showNotification = ({ message, type = 'info' }) => {
        setNotification({ message, type, id: Date.now() })
    }

    const clearNotification = () => {
        setNotification(null)
    }

    const value = {
        employees,
        admin,
        updateEmployees,
        updateAdmins,
        notification,
        showNotification,
        clearNotification,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider

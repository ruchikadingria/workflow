import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'

const ManageEmployees = () => {
    const { employees, admin, updateEmployees, showNotification } = useContext(AuthContext)
    const [firstName, setFirstName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()
        const normalizedEmail = email.trim().toLowerCase()
        if (employees.some(employee => employee.email.toLowerCase() === normalizedEmail)
            || admin.some(account => account.email.toLowerCase() === normalizedEmail)) {
            setError('An account with this email already exists.')
            return
        }

        const employee = {
            id: employees.reduce((highestId, account) => Math.max(highestId, account.id || 0), 0) + 1,
            firstName: firstName.trim(),
            email: normalizedEmail,
            password,
            taskCount: { active: 0, newTask: 0, completed: 0, failed: 0 },
            tasks: [],
        }
        updateEmployees([...employees, employee])
        showNotification({ message: `${employee.firstName} can now sign in.`, type: 'success' })
        setFirstName('')
        setEmail('')
        setPassword('')
        setError('')
    }

    return (
        <section className='p-5 mt-7 rounded-xl bg-slate-900/70 border border-slate-700'>
            <h2 className='text-lg font-semibold'>Employees</h2>
            <p className='mt-1 text-sm text-slate-400'>{employees.length} employee{employees.length === 1 ? '' : 's'}</p>
            <form onSubmit={handleSubmit} className='mt-4 grid gap-3 md:grid-cols-4'>
                <input aria-label='Employee name' value={firstName} onChange={event => setFirstName(event.target.value)} required minLength={2} placeholder='Employee name' className='rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-500' />
                <input aria-label='Employee email' value={email} onChange={event => setEmail(event.target.value)} required type='email' placeholder='Employee email' className='rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-500' />
                <input aria-label='Temporary password' value={password} onChange={event => setPassword(event.target.value)} required minLength={3} type='password' placeholder='Temporary password' className='rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-500' />
                <button type='submit' className='rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium hover:bg-emerald-500'>Create employee</button>
            </form>
            {error && <p role='alert' className='mt-3 text-sm text-red-300'>{error}</p>}
            {employees.length > 0 && <ul className='mt-4 space-y-2 text-sm text-slate-300'>{employees.map(employee => <li key={employee.id}>{employee.firstName} <span className='text-slate-400'>({employee.email})</span></li>)}</ul>}
        </section>
    )
}

export default ManageEmployees

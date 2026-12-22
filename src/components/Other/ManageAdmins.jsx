import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthContext'

const ManageAdmins = ({ currentAdminEmail }) => {
    const { admin, employees, updateAdmins, showNotification } = useContext(AuthContext)
    const [isOpen, setIsOpen] = useState(false)
    const [firstName, setFirstName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const submitHandler = (event) => {
        event.preventDefault()
        const normalizedEmail = email.trim().toLowerCase()

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        const emailExists = admin.some(account => account.email.toLowerCase() === normalizedEmail)
            || employees.some(employee => employee.email.toLowerCase() === normalizedEmail)

        if (emailExists) {
            setError('An account with this email already exists.')
            return
        }

        const newAdmin = {
            id: admin.reduce((highestId, account) => Math.max(highestId, account.id || 0), 0) + 1,
            firstName: firstName.trim(),
            email: normalizedEmail,
            password
        }

        updateAdmins([...admin, newAdmin])
        showNotification({ message: `${newAdmin.firstName} can now sign in as an admin.`, type: 'success' })
        setFirstName('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
        setError('')
    }

    const removeAdmin = (account) => {
        updateAdmins(admin.filter(existingAdmin => existingAdmin.email !== account.email))
        showNotification({ message: `${account.firstName} no longer has admin access.`, type: 'success' })
    }

    return (
        <section className='mb-7 rounded-xl border border-slate-700 bg-slate-900/70 p-5'>
            <div className='flex flex-wrap items-center justify-between gap-3'>
                <div>
                    <h2 className='text-lg font-semibold'>Admin access</h2>
                    <p className='text-sm text-slate-400'>{admin.length} administrator{admin.length === 1 ? '' : 's'}</p>
                </div>
                <button
                    type='button'
                    onClick={() => {
                        setIsOpen(current => !current)
                        setError('')
                    }}
                    className='rounded-lg border border-emerald-500/50 px-4 py-2 text-sm font-medium text-emerald-300 hover:bg-emerald-500/10'
                >
                    {isOpen ? 'Close' : 'Manage admins'}
                </button>
            </div>

            {isOpen && (
                <div className='mt-5 grid gap-6 border-t border-slate-700 pt-5 md:grid-cols-2'>
                    <div>
                        <h3 className='mb-3 text-sm font-medium text-slate-200'>Current administrators</h3>
                        <div className='space-y-2'>
                            {admin.map(account => (
                                <div key={account.id} className='flex items-center justify-between rounded-lg bg-slate-800/70 px-4 py-3'>
                                    <div>
                                        <p className='font-medium'>{account.firstName}</p>
                                        <p className='text-xs text-slate-400'>{account.email}</p>
                                    </div>
                                    {account.email === currentAdminEmail
                                        ? <span className='rounded-full bg-emerald-900/60 px-2 py-1 text-xs text-emerald-300'>You</span>
                                        : <button type='button' onClick={() => removeAdmin(account)} className='rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-medium text-red-300 hover:bg-red-500/10'>Remove</button>}
                                </div>
                            ))}
                        </div>
                    </div>

                    <form onSubmit={submitHandler} className='space-y-3'>
                        <h3 className='text-sm font-medium text-slate-200'>Add an administrator</h3>
                        <input value={firstName} onChange={event => setFirstName(event.target.value)} required minLength={2} type='text' placeholder='First name' className='w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-500' />
                        <input value={email} onChange={event => setEmail(event.target.value)} required type='email' placeholder='Email address' className='w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-500' />
                        <input value={password} onChange={event => setPassword(event.target.value)} required minLength={3} type='password' placeholder='Password' className='w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-500' />
                        <input value={confirmPassword} onChange={event => setConfirmPassword(event.target.value)} required minLength={3} type='password' placeholder='Confirm password' className='w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-emerald-500' />
                        {error && <p className='text-sm text-red-300' role='alert'>{error}</p>}
                        <button type='submit' className='w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium hover:bg-emerald-500'>Add administrator</button>
                    </form>
                </div>
            )}
        </section>
    )
}

export default ManageAdmins

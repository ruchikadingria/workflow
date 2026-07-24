import React, { useState } from 'react'

const Login = ({ handleLogin, handleRegister }) => {

    const [isRegistering, setIsRegistering] = useState(false)
    const [firstName, setFirstName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()

        if (isRegistering) {
            if (password !== confirmPassword) {
                setError('Passwords do not match.')
                return
            }

            const result = handleRegister(firstName, email, password)
            if (!result.success) {
                setError(result.message)
                return
            }
        } else {
            handleLogin(email, password)
        }

        setError('')
        setPassword('')
        setConfirmPassword('')
    }

    const switchMode = () => {
        setIsRegistering(current => !current)
        setFirstName('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
        setError('')
    }

    return (
    <div className='min-h-screen w-screen bg-slate-900 flex items-center justify-center px-4'>
            <div className='max-w-md w-full bg-slate-900/70 border border-slate-700 rounded-2xl shadow-xl p-8'>
                <div className='mb-8 text-center'>
                    <div className='inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-emerald-600/90 text-2xl font-bold'>
                        WF
                    </div>
                    <h1 className='mt-4 text-2xl font-semibold text-white'>WorkFlow</h1>
                    <p className='mt-1 text-sm text-slate-300'>
                        {isRegistering
                            ? 'Create an employee account.'
                            : <>Sign in as <span className='font-medium text-emerald-300'>Admin</span> or <span className='font-medium text-emerald-300'>Employee</span>.</>}
                    </p>
                </div>

                <form
                    onSubmit={submitHandler}
                    className='space-y-5'
                >
                    {isRegistering && (
                        <div className='space-y-2'>
                            <label className='block text-sm font-medium text-slate-200'>
                                First name
                            </label>
                            <input
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                                minLength={2}
                                className="w-full text-white outline-none bg-slate-900/80 border border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 py-2.5 px-4 text-sm rounded-xl placeholder:text-slate-500 transition"
                                type="text"
                                placeholder='Enter your first name'
                            />
                        </div>
                    )}

                    <div className='space-y-2'>
                        <label className='block text-sm font-medium text-slate-200'>
                            Email
                        </label>
                        <input
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                            }}
                            required
                            className="w-full text-white outline-none bg-slate-900/80 border border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 py-2.5 px-4 text-sm rounded-xl placeholder:text-slate-500 transition"
                            type="email"
                            placeholder={isRegistering ? 'you@example.com' : 'admin@me.com or employee email'}
                        />
                    </div>

                    <div className='space-y-2'>
                        <label className='block text-sm font-medium text-slate-200'>
                            Password
                        </label>
                        <input
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                            }}
                            required
                            minLength={isRegistering ? 3 : undefined}
                            className="w-full text-white outline-none bg-slate-900/80 border border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 py-2.5 px-4 text-sm rounded-xl placeholder:text-slate-500 transition"
                            type="password"
                            placeholder='Enter your password'
                        />
                    </div>

                    {isRegistering && (
                        <div className='space-y-2'>
                            <label className='block text-sm font-medium text-slate-200'>
                                Confirm password
                            </label>
                            <input
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                minLength={3}
                                className="w-full text-white outline-none bg-slate-900/80 border border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 py-2.5 px-4 text-sm rounded-xl placeholder:text-slate-500 transition"
                                type="password"
                                placeholder='Re-enter your password'
                            />
                        </div>
                    )}

                    {error && (
                        <p className='text-sm text-red-300' role='alert'>{error}</p>
                    )}

                    <button
                        type="submit"
                        className="w-full mt-2 text-white bg-emerald-600 hover:bg-emerald-500 py-2.5 px-5 text-sm font-medium rounded-xl shadow-lg shadow-emerald-900/40 transition"
                    >
                        {isRegistering ? 'Create account' : 'Log in'}
                    </button>
                </form>

                <p className='mt-6 text-center text-sm text-slate-300'>
                    {isRegistering ? 'Already have an account?' : "Don't have an account?"}{' '}
                    <button
                        type='button'
                        onClick={switchMode}
                        className='font-medium text-emerald-300 hover:text-emerald-200 transition'
                    >
                        {isRegistering ? 'Log in' : 'Register'}
                    </button>
                </p>
            </div>
        </div>
    )
}

export default Login

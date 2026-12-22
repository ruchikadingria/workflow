import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
    const [role, setRole] = useState('admin')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (event) => {
        event.preventDefault()
        handleLogin(email, password, role)
        setPassword('')
    }

    return (
        <div className='min-h-screen w-screen bg-slate-900 flex items-center justify-center px-4'>
            <div className='max-w-md w-full bg-slate-900/70 border border-slate-700 rounded-2xl shadow-xl p-8'>
                <div className='mb-8 text-center'>
                    <div className='inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-emerald-600/90 text-2xl font-bold'>WF</div>
                    <h1 className='mt-4 text-2xl font-semibold text-white'>WorkFlow</h1>
                    <p className='mt-1 text-sm text-slate-300'>{role === 'admin' ? 'Admin login: manage employees and assign tasks.' : 'Employee login: view and update your assigned tasks.'}</p>
                </div>
                <div className='mb-5 grid grid-cols-2 gap-2 rounded-xl bg-slate-800 p-1' aria-label='Choose login role'>
                    <button type='button' onClick={() => setRole('admin')} aria-pressed={role === 'admin'} className={`rounded-lg px-3 py-2 text-sm font-medium transition ${role === 'admin' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>Admin login</button>
                    <button type='button' onClick={() => setRole('employee')} aria-pressed={role === 'employee'} className={`rounded-lg px-3 py-2 text-sm font-medium transition ${role === 'employee' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-slate-700'}`}>Employee login</button>
                </div>
                {role === 'admin' ? <div className='mb-5 rounded-xl border border-emerald-700/60 bg-emerald-950/40 px-4 py-3 text-sm text-slate-200' aria-label='Demo admin credentials'>
                    <p className='font-medium text-emerald-300'>Demo admin account</p>
                    <p className='mt-1'>Email: <span className='font-mono'>admin@me.com</span></p>
                    <p>Password: <span className='font-mono'>123</span></p>
                </div> : <p className='mb-5 rounded-xl border border-slate-700 bg-slate-800/60 px-4 py-3 text-sm text-slate-300'>Use the email and password your admin gave you. Your assigned tasks will appear after you log in.</p>}
                <form onSubmit={submitHandler} className='space-y-5'>
                    <div className='space-y-2'>
                        <label className='block text-sm font-medium text-slate-200' htmlFor='login-email'>Email</label>
                        <input id='login-email' value={email} onChange={event => setEmail(event.target.value)} required className='w-full text-white outline-none bg-slate-900/80 border border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 py-2.5 px-4 text-sm rounded-xl placeholder:text-slate-500 transition' type='email' placeholder='Email address' />
                    </div>
                    <div className='space-y-2'>
                        <label className='block text-sm font-medium text-slate-200' htmlFor='login-password'>Password</label>
                        <input id='login-password' value={password} onChange={event => setPassword(event.target.value)} required className='w-full text-white outline-none bg-slate-900/80 border border-slate-600 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 py-2.5 px-4 text-sm rounded-xl placeholder:text-slate-500 transition' type='password' placeholder='Enter your password' />
                    </div>
                    <button type='submit' className='w-full mt-2 text-white bg-emerald-600 hover:bg-emerald-500 py-2.5 px-5 text-sm font-medium rounded-xl shadow-lg shadow-emerald-900/40 transition'>Log in as {role === 'admin' ? 'Admin' : 'Employee'}</button>
                </form>
                <p className='mt-5 text-center text-xs text-slate-400'>
                    {role === 'admin' ? 'Employee?' : 'Admin?'}{' '}
                    <button type='button' onClick={() => setRole(role === 'admin' ? 'employee' : 'admin')} className='font-medium text-emerald-300 hover:text-emerald-200'>
                        Log in on the {role === 'admin' ? 'Employee' : 'Admin'} login
                    </button>
                </p>
            </div>
        </div>
    )
}

export default Login

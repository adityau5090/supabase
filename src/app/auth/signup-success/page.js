import { Card } from '@/components/ui/card'
import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const SignupSuccess = () => {
  return (
    <main className='bg-zinc-950 min-h-screen flex items-center justify-center px-4'>
        <Card className={"w-full max-w-md p-6 bg-zinc-900 border-zinc-800 text-center"}>
            <h1 className='font-bold text-2xl text-emerald-400 mb-4 '>Check your Email</h1>
            <p className='text-zinc-400 mx-3 text-sm mb-4'>We have sent a confimation. Please check your email to verify your account.</p>
            <Link href="/auth/login">
            <Button className='text-zinc-300 hover:bg-emerald-800 w-full bg-emerald-700'>Back to Login</Button>
            </Link>
        </Card>
    </main>
  )
}

export default SignupSuccess

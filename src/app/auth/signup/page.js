"use client"
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Spinner } from '@/components/ui/spinner'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const Signup = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("") 
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const supabase = createClient();
    const router = useRouter();
    
    const handleSubmit =  async (e) => {
            e.preventDefault();
            setLoading(true);
            setError(null);
    
            try {
                const {error} = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo:process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL || window.location.origin
                    }
                })
    
                if(error) throw error;
    
                router.push("/auth/signup-success")
    
            } catch (error) {
                setError(error instanceof Error ? error.message : "Signup Failed")
            }finally{
                setLoading(false )
            }
    }

  return (
    <main className='min-h-screen bg-zinc-950 flex items-center justify-center px-4'>
        <Card className={"w-full max-w-md bg-zinc-900 border-zinc-800 px-6 py-6 border-r-4 border-r-emerald-400"}>
            <h1 className='text-xl font-bold text-emerald-400 mb-2'>Sign up</h1>

            <form onSubmit={handleSubmit} className='space-y-4'>
                <div>
                    <Label className={"text-sm text-zinc-300 font-medium mb-2 block ml-1"}>Email</Label>
                    <Input type="email" value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="test@youremail.com"
                    className={"bg-zinc-800 border-zinc-600 text-zinc-50"} 
                    required
                    />
                </div>

                <div>
                    <Label className={"text-sm text-zinc-300 font-medium mb-2 block ml-1"}>Password</Label>
                    <Input type="password" value={password} 
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className={"bg-zinc-800 border-zinc-600 text-zinc-50"} 
                    required
                    />
                </div>

                {error && <div className='bg-red-900/20 border border-red-800 rounded-lg text-red-400 text-sm p-2.5'>{error}</div>}

                <Button 
                className={"w-full bg-emerald-600 hover:bg-emerald-700 cursor-pointer"}>
                    {loading ? <div className='w-full h-full flex items-center justify-center gap-3'
                    >Please wait <Spinner/> </div> : "Sign up"}
                </Button>
            </form>

            <p className='text-center text-zinc-400 mt-4'>
                Already have an account?{" "} 
                <Link href="/auth/login"
                className="text-emerald-400 hover:text-emerald-300" >Login</Link>
            </p>
        </Card>
    </main>
  )
}

export default Signup

import { useState } from "react"
import { Eye, EyeOff } from 'lucide-react';

const Form = () =>{
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = (e) =>{
        e.preventDefault()

        // 1. The Security Guard (Regex)
        // ^[a-zA-Z0-9] means: Only letters and numbers allowed (No special characters)
        // (?=.*[a-z]) means: Must have at least one small letter
        // (?=.*[A-Z]) means: Must have at least one capital letter
        // (?=.*\d) means: Must have at least one number
        // {8,16} means: Length must be between 8 and 16
        const passwordRules = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z0-9]{8,16}$/;

        // 2. The Check
        if (!passwordRules.test(password)) {
            alert("Password must be 8-16 chars, include Uppercase, Lowercase, Number, and NO special characters.");
            return; // Stop the code here if it doesn't match
        }

        try {
            console.log({ username, password })
        } catch (error) {
           console.log(error.message) 
        }
    }

    return(
        <div className="min-h-screen w-full flex items-center bg-slate-200 justify-center">
            <form onSubmit={handleSubmit} className="min-w-lg rounded-md bg-white flex flex-col gap-4 px-10 py-14">
                <input value={username} onChange={(e)=>{setUsername(e.target.value)}} placeholder="username" type="text" className="placeholder:text-sm placeholder:font-light placholder:text-amber-400 py-2 px-3 rounded-full w-full ring-amber-300 ring-1" />
                
                <div className="relative">
                    <input 
                        value={password} 
                        onChange={(e)=>{setPassword(e.target.value)}} 
                        placeholder="password" 
                        type={showPassword ? "text" : "password"} 
                        className="placeholder:text-sm placeholder:font-light placholder:text-amber-400 py-2 px-3 rounded-full w-full ring-amber-300 ring-1" 
                    />
                    
                    <div 
                        className="absolute right-3 top-2.5 cursor-pointer text-slate-400"
                        onClick={() => setShowPassword(!showPassword)} 
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </div>
                </div>

                <button type="submit" className="bg-amber-400 py-2 px-4 rounded-xl text-white text-sm mt-5">Submit</button>
            </form>
        </div>
    )
}

export default Form
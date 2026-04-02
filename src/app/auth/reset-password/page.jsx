export default function ResetPassword(){

return(

<div className="min-h-screen flex items-center justify-center bg-gray-100">

<div className="bg-white p-8 rounded shadow w-full max-w-md">

<h2 className="text-xl font-bold text-center mb-6">
Reset Password
</h2>

<input
type="password"
placeholder="New Password"
className="w-full border p-2 rounded mb-4"
/>

<input
type="password"
placeholder="Confirm Password"
className="w-full border p-2 rounded mb-4"
/>

<button className="w-full bg-blue-600 text-white py-2 rounded">
Reset Password
</button>

</div>

</div>

)
}
export default function Dashboard(){

 const role = localStorage.getItem("role")

 return(

  <div className="min-h-screen bg-gray-100 p-10">

   <h1 className="text-3xl font-bold mb-8 text-center">
    Dashboard
   </h1>

   <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">

    {role==="USER" && (
     <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-2">
       User Panel
      </h2>
      <p className="text-gray-600">
       Welcome USER. You can view your personal content here.
      </p>
     </div>
    )}

    {role==="ADMIN" && (
     <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-semibold mb-2">
       Admin Panel
      </h2>
      <p className="text-gray-600">
       Admin privileges enabled. Manage system content.
      </p>
     </div>
    )}

   </div>

  </div>
 )
}
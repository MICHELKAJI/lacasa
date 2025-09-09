import Link from "next/link";

export default function HeaderLanding(){
    return(
        <div className=" fixed z-50 w-full">
           <header className="flex flex-row justify-between bg-white py-5 lg:px-40 px-4">
              <div><img src="" alt="" /></div>
              <div><Link href="/connexion/login"  className="bg-purple-600 text-white text-sm font-semibold rounded-full shadow-lg border border-purple-900 py-2 px-3  hover:bg-pink-700 transition">Connexion</Link></div>
           </header>
       </div>
    )
}


import Link from "next/link";

export function Navbar(){
    return(
        <nav className="w-full py-5 flex items-center justify-between">
            <div className="flex item-center gap-8">
                <Link href='/'>
                <h1 className="text-3xl font-bold">
                    Next <span className="text-blue-500">pro</span></h1>
                </Link>
            </div>
            <div className="flex item-center gap-2">
                <Link href="/about">About</Link>
                <Link href="/contact">Blog</Link>
                <Link href="/contact">Contact</Link>
            </div>
            <div className="flex item-center gap-2">
                <Link href="/sign">About</Link>
                <Link href="/contact">Blog</Link>
                <Link href="/contact">Contact</Link>
            </div>

        </nav>
    )
}
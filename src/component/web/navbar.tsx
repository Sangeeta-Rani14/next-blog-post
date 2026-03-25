import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export function Navbar() {
    return (
        <nav className="w-full py-5 flex items-center justify-between">
            <div className="flex item-center gap-8">
                <Link href='/'>
                    <h1 className="text-3xl font-bold">
                        Next <span className="text-blue-500">pro</span></h1>
                </Link>
            </div>
            <div className="flex item-center gap-2">
                <Link href="/about" className={buttonVariants({
                    variant: "ghost"
                })}
                >

                    About
                </Link>
                <Link className={buttonVariants({
                    variant: "ghost"
                })} href="/contact">Blog</Link>
                <Link href="/contact" className={buttonVariants({
                    variant: "ghost"
                })}>Contact</Link>
            </div>
            <div className="flex item-center gap-2">
                <Link href="/sign" className={buttonVariants()}>SignUp</Link>
                <Link href="/contact" className={buttonVariants({
                    variant: "outline"
                })}>Login</Link>

            </div>

        </nav>
    )
}
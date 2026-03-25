import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full py-4 flex items-center justify-between border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex items-center gap-8">
                <Link href='/'>
                    <h1 className="text-3xl font-bold">
                        Next <span className="text-blue-500">pro</span></h1>
                </Link>
            </div>
            <div className="hidden md:flex flex-1 items-center justify-center gap-2">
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
            <div className="flex items-center gap-2">
                <Link href="/auth/sign-up" className={buttonVariants()}>SignUp</Link>
                <Link href="/contact" className={buttonVariants({
                    variant: "outline"
                })}>Login</Link>
                <ThemeToggle/>

            </div>

        </nav>
    )
}
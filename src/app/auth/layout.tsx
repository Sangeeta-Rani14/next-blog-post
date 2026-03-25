import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({children}:{children:React.ReactNode}){
    return(
        <div className="min-h-screen flex items-center justify-center">
            <div className="absolute left-5 top-5 flex">
                <Link href="/" className={buttonVariants()}> <ArrowLeft className="size-4" /> Go back</Link>
              
            </div>
            <div className="w-full mx-auto max-w-md">{children}</div>
        </div>
    )
}
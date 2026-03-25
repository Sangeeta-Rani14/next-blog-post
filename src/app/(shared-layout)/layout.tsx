import { Navbar } from "@/component/web/navbar";


export default function SharedLayout({children}:{children: React.ReactNode}){
    return(
        <>
            <Navbar/>
            {children}
        </>
    )
}
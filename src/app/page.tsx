import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
   <>
   helllo from index
   {/* <a href="/about">About</a> */}
   <Link href="/about">About</Link>
   </>
  );
}

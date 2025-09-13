import Link from "next/link";
import Image from "next/image";
import SearchFilters from "./SearchFilters";
import UserNav from "./UserNav";
import { getUserId } from "@/app/lib/actions";
import AddPropertyButton from "./AddPropertyButton";


const Navbar = async () => {
    const userId = await getUserId();
    console.log("User ID in Navbar:", userId);


    return (
        <nav className="w-full fixed top-0 left-0 py-6 border-b bg-white z-10">
            <div className="max-w-[1500px] mx-auto px-6">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="text-red-500 text-2xl">
                        <Image src="/logo.png" alt="djangobnb logo"
                        className="sm"
                        width={180}
                        height={38}
                        style={{ width: "auto", height: "auto" }}
                    />
                    </Link>
                    <div className="flex space-x-6">
                        <SearchFilters />
                    </div>
                    <div className="flex items-center space-x-6">
                        <AddPropertyButton
                            userId={userId}
                        />
                        <UserNav
                            userId={userId}
                        />
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar

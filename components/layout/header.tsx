
const headerBar = ["Shop", "About Us", "Contact", "Blog"]
import {Search, ShoppingCart} from "lucide-react"
export default function Header() {
    return (
        <header className="flex justify-between bg-white dark:bg-neutral-800 border">
            <nav className="px-20 flex justify-between w-full ">
                <div className="flex h-full items-center space-x-96">
                    <img src="/logo/LOGO arteria 1.png" className="flex rounded-b-none" width="120px" height="100px" alt="logo" />
                    <div className="flex gap-12">
                        {headerBar.map((head, i) =>
                            <div
                                key={i}
                                className="flex gap-2 items-center justify-center">
                                <button className="hover:text-cumin-400 hover:underline">
                                    <span className="font-semibold  ">{head}</span>
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="flex items-center space-x-4">
                        <Search size={20}/>
                        <ShoppingCart size={20}/>
                    </div>
                </div>

            </nav>
        </header>
    )
}
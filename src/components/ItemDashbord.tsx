import { Link } from "react-router-dom"

interface props {
    text: string,
    linkTo: string,
    icon: string
}

export default function ItemDashbord({ linkTo, text, icon }: props) {
    return (
        <Link to={linkTo}>
            <li className="w-full px-4 flex items-center gap-2 h-8 rounded-2xl text-[14px] font-opensans font-medium text-black 
            hover:bg-zinc-700 hover:[outline:solid_orange_2px] hover:text-zinc-50 transition-[outline-color] transition-colors duration-200 ease-in-out ">
                <img src={icon} alt="" className="h-[40%]" />
                <span>{text}</span>
            </li>
        </Link>
    )
}
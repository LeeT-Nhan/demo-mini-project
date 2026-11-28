import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown,Search } from 'lucide-react'
export default function Header() {
	return (
		<div id="header" className="bg-black h-11.5 flex justify-between items-center sticky top-0 z-50">
			<ul id="nav" className="text-white flex h-11.5 uppercase items-center text-[16px] stroke-[2.5]">
				<li>
					<a href="#" className="px-6  leading-11.5 hover:text-black hover:bg-[#ccc] inline-block">
						Home
					</a>
				</li>
				<li>
					<a href="#" className="px-6  leading-11.5 hover:bg-[#ccc] hover:text-black inline-block">
						Band
					</a>
				</li>
				<li>
					<a href="#" className="px-6  leading-11.5 hover:bg-[#ccc] hover:text-black inline-block">
						Tour
					</a>
				</li>
				<li>
					<a href="#" className="px-6  leading-11.5 hover:bg-[#ccc] hover:text-black inline-block">
						Contact
					</a>
				</li>
				<li className="relative group">
					<a href="#" className="px-6 leading-11.5 group-hover:bg-[#ccc] group-hover:text-black flex items-center ">
						More
						<ChevronDown className=" w-6 h-6 text-white inline-block group-hover:text-black" />
					</a>
					<ul className=" hidden group-hover:block absolute top-full left-0 bg-white text-black w-[160px] text-[16px] normal-case shadow-xl">
						<li className="">
							<a href="#" className='px-4 py-2 block hover:bg-[#ccc]'>Merchandise</a>
						</li>
						<li className="">
							<a href="#" className='px-4 py-2 block hover:bg-[#ccc]'>Extras</a>
						</li>
						<li className="">
							<a href="#" className='px-4 py-2 block hover:bg-[#ccc]'>Media</a>
						</li>
					</ul>
				</li>
			</ul>
			<div className="px-6 h-full flex items-center hover:bg-[#f44336] cursor-pointer">
				<Search className="w-6 h-6 text-white stroke-[2.5]" />
			</div>
		</div>
	)
}

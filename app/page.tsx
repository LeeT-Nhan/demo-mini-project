import Header from './components/Header'
import Banner from './components/Banner'
import About from './components/About'
export default function Home() {
	return (
		<div className="min-h-screen flex flex-col var font-sans m-0 p-0 box-border">
			<Header />
			<Banner />
			<About />
		</div>
	)
}

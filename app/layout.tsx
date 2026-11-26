import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
	title: 'Demo - The Bank Web',
	description: 'Demo cho spit mini project',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="vi" className="scroll-smooth">
			<body className="min-h-screen flex flex-col bg-slate-950 text-slate-100 antialiased">


				<main className="grow">{children}</main>

			</body>
		</html>
	)
}

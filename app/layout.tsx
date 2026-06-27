import { Header } from '@/components/header'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import { Geist, Geist_Mono, Roboto } from 'next/font/google'
import './globals.css'
import {Toaster} from "@/components/ui/sonner";

const roboto = Roboto({ subsets: ['latin'], variable: '--font-sans' })

const geistSans = Geist({
	variable: '--font-geist-sans',
	subsets: ['latin']
})

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin']
})

export const metadata: Metadata = {
	title: 'PC Builder App',
	description: 'Build your custom PC'
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="en"
			className={cn(
				'h-full',
				'antialiased',
				'dark',
				geistSans.variable,
				geistMono.variable,
				'font-sans',
				roboto.variable
			)}
		>
			<body className="min-h-full flex flex-col bg-gradient-to-br from-indigo-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
				<Header />
				{children}
			    <Toaster position="top-right" />
			</body>
		</html>
	)
}

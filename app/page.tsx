import { Button } from '@/components/ui/button'
import { TypographyH1 } from '@/components/ui/typography-h1'
import { Computer, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
	return (
		<div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
			<main className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-12 text-center">
				<Computer className="h-20 w-20 text-primary" />
				<TypographyH1>
					Build your dream PC with our easy-to-use configurator.
					Choose components, compare prices, and save your builds.
				</TypographyH1>
				<Button asChild size="lg" className="group mt-4">
					<Link href="/dashboard" className="flex items-center gap-2">
						Start building
						<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
					</Link>
				</Button>
				<div className="mt-12 grid grid-cols-3 gap-6 w-full max-w-sm">
					<div>
						<p className="text-2xl font-bold">50+</p>
						<p className="text-sm text-muted-foreground">Components</p>
					</div>
					<div>
						<p className="text-2xl font-bold">10k</p>
						<p className="text-sm text-muted-foreground">Assemblies</p>
					</div>
					<div>
						<p className="text-2xl font-bold">24/7</p>
						<p className="text-sm text-muted-foreground">Support</p>
					</div>
				</div>
			</main>
		</div>
	)
}

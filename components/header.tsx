import { auth } from '@/auth'
import Link from 'next/link'
import { HeaderNav } from './header-nav'
import { TypographyH3 } from './ui/typography-h3'

export async function Header() {
	const session = await auth()

	return (
		<header className="container mx-auto flex items-center p-4">
			<div className="shrink-0">
				<TypographyH3>
					<Link className="bg-gradient-to-r from-[oklch(0.52_0.105_223.128)] to-[oklch(1_0_0)] bg-clip-text text-transparent" href={session?.user ? '/dashboard' : '/'}>
						PC
					</Link>
				</TypographyH3>
			</div>
			<nav className="min-w-0 flex-1">
				<HeaderNav session={session} />
			</nav>
		</header>
	)
}

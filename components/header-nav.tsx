'use client'

import { getTabValue } from '@/lib/utils'
import { LayoutList, Plus, Users } from 'lucide-react'
import { Session } from 'next-auth'
import { signOut } from 'next-auth/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from './ui/button'
import { Tabs, TabsList, TabsTrigger } from './ui/tabs'

type Props = {
	session: Session | null
}

export function HeaderNav({ session }: Props) {
	const pathname = usePathname()
	const tabValue = getTabValue(pathname)

	if (!session?.user) {
		return (
			<div className="flex justify-end">
				<Button>
					<Link href="/login">Sign in</Link>
				</Button>
			</div>
		)
	}

	return (
		<div className="flex items-center w-full">
			<div className="flex-1 flex justify-center">
				<Tabs value={tabValue} className="w-fit">
					<TabsList>
						<TabsTrigger value="dashboard" asChild>
							<Link href="/dashboard">
								<Plus className="h-5 w-5" />
								Create assembly
							</Link>
						</TabsTrigger>
						<TabsTrigger value="builds" asChild>
							<Link href="/builds">
								<LayoutList className="h-5 w-5" />
								My assemblies
							</Link>
						</TabsTrigger>
						<TabsTrigger value="explore" asChild>
							<Link href="/builds/explore">
								<Users className="h-5 w-5" />
								Public assemblies
							</Link>
						</TabsTrigger>
					</TabsList>
				</Tabs>
			</div>

			<div className="flex justify-end">
				<Button
					size="sm"
					type="button"
					onClick={() => signOut({ redirectTo: '/' })}
				>
					Sign out
				</Button>
			</div>
		</div>
	)
}
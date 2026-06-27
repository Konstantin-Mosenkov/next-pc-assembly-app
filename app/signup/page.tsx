import { auth } from '@/auth'
import { SignupForm } from '@/components/signup-form'
import { redirect } from 'next/navigation'
import Image from "next/image";

export default async function Page() {
	const session = await auth()
	if (session?.user) {
		redirect('/dashboard')
	}
	return (
		<div className="grid min-h-svh lg:grid-cols-2 bg-gradient-to-br from-indigo-50 via-white to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
			<div className="flex flex-col gap-4 p-6 md:p-10">
				<div className="flex flex-1 items-center justify-center">
					<div className="w-full max-w-xs">
						<SignupForm />
					</div>
				</div>
			</div>
			<div className="relative hidden bg-muted lg:block overflow-hidden rounded-tl-3xl">
				<Image
					src="/images/blue-2.jpeg"
					alt="Signup background"
					fill
					className="absolute inset-0 h-full w-full object-cover"
				/>
			</div>
		</div>
	)
}

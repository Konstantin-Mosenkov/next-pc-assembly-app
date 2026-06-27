'use client'

import { loginAction, LoginState } from '@/app/login/actions'
import { Button } from '@/components/ui/button'
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { useActionState } from 'react'
import { ErrorMessage } from './error-message'

export function LoginForm({
	className,
	...props
}: React.ComponentProps<'form'>) {
	const [state, formAction] = useActionState<LoginState | null, FormData>(
		loginAction,
		null
	)

	return (
		<form
			action={formAction}
			className={cn('flex flex-col gap-6', className)}
			{...props}
		>
			<FieldGroup>
				<div className="flex flex-col items-center gap-1 text-center">
					<h1 className="text-2xl font-bold bg-gradient-to-r from-[oklch(0.52_0.105_223.128)] to-[oklch(1_0_0)] bg-clip-text text-transparent">
						Login to your account
					</h1>
					<p className="text-sm text-balance text-muted-foreground">
						Enter your email below to login to your account
					</p>
				</div>
				<Field>
					<FieldLabel htmlFor="email">Email</FieldLabel>
					<Input
						id="email"
						type="email"
						name="email"
						placeholder="m@example.com"
						required
						className="bg-background"
					/>
				</Field>
				<Field>
					<div className="flex items-center">
						<FieldLabel htmlFor="password">Password</FieldLabel>
					</div>
					<Input
						id="password"
						type="password"
						name="password"
						required
						className="bg-background"
					/>
				</Field>
				{state?.error && <ErrorMessage message={state.error} />}
				<Field>
					<Button type="submit">Login</Button>
				</Field>
				<Field>
					<FieldDescription className="text-center">
						Don&apos;t have an account?{' '}
						<a
							href="/signup"
							className="underline underline-offset-4"
						>
							Sign up
						</a>
					</FieldDescription>
				</Field>
			</FieldGroup>
		</form>
	)
}

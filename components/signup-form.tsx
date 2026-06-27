'use client'

import { signupAction, SignupState } from '@/app/signup/actions'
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

export function SignupForm({
	className,
	...props
}: React.ComponentProps<'form'>) {
	const [state, formAction] = useActionState<SignupState | null, FormData>(
		signupAction,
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
						Create your account
					</h1>
					<p className="text-sm text-balance text-muted-foreground">
						Fill in the form below to create your account
					</p>
				</div>
				<Field>
					<FieldLabel htmlFor="name">Full Name</FieldLabel>
					<Input
						id="name"
						type="text"
						name="name"
						placeholder="John Doe"
						required
						className="bg-background"
					/>
				</Field>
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
					<FieldLabel htmlFor="password">Password</FieldLabel>
					<Input
						id="password"
						type="password"
						name="password"
						required
						className="bg-background"
					/>
					<FieldDescription>
						Must be at least 8 characters long.
					</FieldDescription>
				</Field>
				{state?.error && <ErrorMessage message={state.error} />}
				<Field>
					<Button type="submit">Create Account</Button>
				</Field>
				<Field>
					<FieldDescription className="px-6 text-center">
						Already have an account? <a href="/login">Sign in</a>
					</FieldDescription>
				</Field>
			</FieldGroup>
		</form>
	)
}

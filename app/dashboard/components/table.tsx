'use client'

import { Button } from '@/components/ui/button'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import {
	Table,
	TableBody,
	TableCell, TableFooter,
	TableHead,
	TableHeader,
	TableRow
} from '@/components/ui/table'
import { Component, ComponentCategory } from '@/lib/types'
import {
	Box,
	Cpu,
	Fan,
	HardDrive,
	MemoryStick,
	Monitor,
	Plus,
	Server,
	Zap
} from 'lucide-react'
import { useState } from 'react'
import {
	AddComponentDialogContent
} from "@/app/dashboard/components/add-component-dialog";

const iconMap: Record<ComponentCategory['icon'], React.ElementType> = {
	cpu: Cpu,
	gpu: Monitor,
	motherboard: Server,
	ram: MemoryStick,
	ssd: HardDrive,
	psu: Zap,
	case: Box,
	cooler: Fan
}

type CategoryRow = {
	id: string
	name: string
	icon: keyof typeof iconMap
}

type Props = {
	components: CategoryRow[]
	selectedByCategory: Record<string, Component | null>
	onSelectedComponent: (categoryId: string, component: Component | null) => void
}

export function TableParts({
	components,
	selectedByCategory,
	onSelectedComponent
}: Props) {
	const [openCategoryId, setOpenCategoryId] = useState<string | null>(null)

	const totalPrice = Object.values(selectedByCategory).reduce(
		(sum, c) => sum + (c?.price ?? 0),
		0
	)

	return (
		<Table>
			<TableHeader>
				<TableRow>
					<TableHead className="w-[100px]">Component</TableHead>
					<TableHead>Type</TableHead>
					<TableHead>Model</TableHead>
					<TableHead>Price</TableHead>
					<TableHead className="text-right">Action</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{components.map(category => {
					const Icon = iconMap[category.icon]
					const selected = selectedByCategory[category.id]

					return (
						<TableRow
							key={category.id}
							className="my-2"
						>
							<TableCell>
								<div className="flex items-center">
									<Icon className="h-5 w-5 mr-1" />
								</div>
							</TableCell>
							<TableCell className="font-bold">{category.name}</TableCell>
							<TableCell>{selected?.name ?? '_'}</TableCell>
							<TableCell>{selected?.price ?? '_'}</TableCell>
							<TableCell className="text-right">
								<Dialog
									open={openCategoryId === category.id}
									onOpenChange={open =>
										setOpenCategoryId(open ? category.id : null)
									}
								>
									<DialogTrigger asChild>
										<Button
											variant="secondary"
											size="sm"
										>
											<Plus className="h-5 w-5 mr-1" />
											{selected ? 'Change' : 'Add'}
										</Button>
									</DialogTrigger>
									<AddComponentDialogContent
										categoryId={category.id}
										categoryName={category.name}
										onSelect={(c) => {
											onSelectedComponent(category.id, c);
											setOpenCategoryId(null)
										}}/>
								</Dialog>
							</TableCell>
						</TableRow>
					)
				})}
			</TableBody>
			<TableFooter>
				<TableRow>
					<TableCell colSpan={5}>
						<p className="font-medium">Assembly price</p>
						<p className="font-light text-gray-500">
							{new Intl.NumberFormat('ru-Ru').format(totalPrice)}
						</p>
					</TableCell>
				</TableRow>
			</TableFooter>
		</Table>
	)
}

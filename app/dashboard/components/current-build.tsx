'use client'

import { Button } from '@/components/ui/button'
import { TypographyH1 } from '@/components/ui/typography-h1'
import { componentCategories } from '@/lib/constants'
import { Component } from '@/lib/types'
import { useCallback, useState } from 'react'
import { TableParts } from './table'
import {SaveBuildDialog} from "@/app/dashboard/components/save-build-dialog";

export const CurrentBuild = () => {
	const [selectedByCategory, setSelectedByCategory] = useState<
		Record<string, Component | null>
	>({})
	const [saveDialogOpen, setSaveDialogOpen] = useState(false)

	const onSelectComponent = useCallback(
		(categoryId: string, component: Component | null) => {
			setSelectedByCategory(prev => ({ ...prev, [categoryId]: component }))
		},
		[]
	)

	return (
		<>
			<div className="flex justify-between mb-8">
				<TypographyH1>Collect your assembly</TypographyH1>
				<Button onClick={() => setSaveDialogOpen(true)}>Assembly components</Button>
			</div>
			<div className="min-w-0 overflow-x-auto">
				<TableParts
					components={componentCategories}
					onSelectedComponent={onSelectComponent}
					selectedByCategory={selectedByCategory}
				/>
				<SaveBuildDialog
					open={saveDialogOpen}
					onOpenChange={setSaveDialogOpen}
					selectedByCategory={selectedByCategory}
				/>
			</div>
		</>
	)
}

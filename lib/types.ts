export type ComponentCategory = {
	id: string
	name: string
	icon:
		| 'cpu'
		| 'gpu'
		| 'motherboard'
		| 'ram'
		| 'ssd'
		| 'psu'
		| 'case'
		| 'cooler'
}

export type Component = {
	id: string
	name: string
	price: number
	type: ComponentType
	socket: string | null
}

export type ComponentType =
	| 'cpu'
	| 'gpu'
	| 'ram'
	| 'ssd'
	| 'motherboard'
	| 'psu'
	| 'case'
	| 'cooler'

export const categoryIdToDbType: Record<string, ComponentType> = {
	cpu: 'cpu',
	gpu: 'gpu',
	ram: 'ram',
	ssd: 'ssd',
	motherboard: 'motherboard',
	psu: 'psu',
	case: 'case',
	cooler: 'cooler'
}

export const dbTypeToCategoryId: Record<ComponentType, string> = {
	cpu: 'cpu',
	gpu: 'gpu',
	ram: 'ram',
	ssd: 'ssd',
	motherboard: 'motherboard',
	psu: 'psu',
	case: 'case',
	cooler: 'cooler'
}

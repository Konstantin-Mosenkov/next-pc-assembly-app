import { ComponentCategory } from './types'

export const componentCategories: ComponentCategory[] = [
	{ id: 'cpu', name: 'CPU', icon: 'cpu' },
	{ id: 'gpu', name: 'Видеокарта', icon: 'gpu' },
	{ id: 'motherboard', name: 'Материнская плата', icon: 'motherboard' },
	{ id: 'ram', name: 'Оперативная память', icon: 'ram' },
	{ id: 'ssd', name: 'Накопитель', icon: 'ssd' },
	{ id: 'psu', name: 'Блок Питания', icon: 'psu' },
	{ id: 'case', name: 'Корпус', icon: 'case' },
	{ id: 'cooler', name: 'Охлаждение', icon: 'cooler' }
]

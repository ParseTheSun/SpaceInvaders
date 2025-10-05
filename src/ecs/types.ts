export type Component = Record<string, any>
export type Entity = { id: number } & Component

export type World = {
	time: { now: number; dt: number }
	size: { w: number; h: number }
	nextId: number
	entities: Entity[]
	resources: {
		input: { pressed: Set<string>; justPressed: Set<string> }
		score: number
		gameOver: boolean
		level: number
		enemies: {
			count: number
			columns: number
			rows: number
		}
	}
}

export type System = (w: World) => World

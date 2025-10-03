export type Entity = { id: number } & Record<string, unknown>

export type World = {
	time: { now: number; dt: number }
	size: { w: number; h: number }
	nextId: number
	entities: Entity[]
	resources: {
		input: { pressed: Set<string>; justPressed: Set<string> }
		score: number
		gameOver: boolean
	}
}

export type System = (w: World) => World

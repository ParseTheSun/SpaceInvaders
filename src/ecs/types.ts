//ENTITY
export type Entity = { id: number } & Component

export type CollisionEntity = Entity & PositionComponent & RectComponent & VelocityComponent
export type EnemyEntity = CollisionEntity & EnemyComponent
export type PlayerEntity = CollisionEntity & PlayerComponent

// SYSTEM
export type System = (w: World) => World

//COMPONENT
export type Component = Record<string, any>
export type PositionComponent = { position: { x: number; y: number } }
export type VelocityComponent = { velocity: { vx: number; vy: number } }
export type RectComponent = { rect: { w: number; h: number } }
export type PlayerComponent = { player: boolean }
export type EnemyComponent = { enemy: boolean }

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
		objects: {
			ship: {
				w: number
				h: number
			}
			bullet: {
				w: number
				h: number
			}
		}
		player: {
			speed: number
			startPosition: { x: number; y: number }
		}
		enemies: {
			grid: {
				gridMarginX: number
				gridMarginY: number
				gridGapY: number
			}
			speedY: number
			count: number
			columns: number
			rows: number
		}
		map: {
			ceil: number
			floor: number
		}
	}
}

import { ENEMY_COLS, ENEMY_ROWS } from '../game/config'
import type { Entity, World } from './types'
import { merge, assoc } from './utils'

export const createWorld = (w: number, h: number): World => ({
	time: { now: 0, dt: 0 },
	size: { w, h },
	nextId: 1,
	entities: [],
	resources: {
		input: { pressed: new Set(), justPressed: new Set() },
		score: 0,
		gameOver: false,
		level: 0,
		enemies: {
			columns: ENEMY_COLS,
			rows: ENEMY_ROWS,
			count: 0,
		},
	},
})

export const addEntity = (world: World, comps: Record<string, unknown>): World =>
	merge(world, { nextId: world.nextId + 1, entities: [...world.entities, { id: world.nextId, ...comps }] })

export const updateWhere = (pred: (e: Entity) => boolean, updater: (e: Entity) => Entity, world: World): World =>
	assoc(
		world,
		'entities',
		world.entities.map((e) => (pred(e) ? updater(e) : e))
	)

export const removeWhere = (pred: (e: Entity) => boolean, world: World): World =>
	assoc(
		world,
		'entities',
		world.entities.filter((e) => !pred(e))
	)

export const query = (pred: (e: Entity) => boolean, world: World) => world.entities.filter(pred)

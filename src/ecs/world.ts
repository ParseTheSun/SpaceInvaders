import {
	BULLET_H,
	BULLET_W,
	CEILING_Y,
	ENEMY_COLS,
	ENEMY_GRID_MARGIN_X,
	ENEMY_GRID_MARGIN_Y,
	ENEMY_ROWS,
	ENEMY_SPEED,
	ENEMY_Y_GAP,
	FLOOR_Y,
	PLAYER_OFFSET_X,
	PLAYER_SPEED_X,
	SHIP_H,
	SHIP_W,
} from '../game/config'
import { initialSpawn } from '../game/systems/spawn'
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
		objects: {
			ship: {
				w: SHIP_W,
				h: SHIP_H,
			},
			bullet: {
				w: BULLET_W,
				h: BULLET_H,
			},
		},
		player: {
			speed: PLAYER_SPEED_X,
			startPosition: {
				x: w / 2 - PLAYER_OFFSET_X,
				y: h - FLOOR_Y,
			},
		},
		enemies: {
			grid: {
				gridMarginX: ENEMY_GRID_MARGIN_X,
				gridMarginY: ENEMY_GRID_MARGIN_Y,
				gridGapY: ENEMY_Y_GAP,
			},
			speedY: ENEMY_SPEED,
			columns: ENEMY_COLS,
			rows: ENEMY_ROWS,
			count: ENEMY_COLS * ENEMY_ROWS,
		},
		map: {
			ceil: CEILING_Y,
			floor: h - FLOOR_Y,
		},
	},
})

export const bootstrapWorld = (w: number, h: number, preset?: Partial<World['resources']>): World => {
	const baseWorld = createWorld(w, h)
	const worldToReturn = preset ? merge(baseWorld, { resources: merge(baseWorld.resources, preset) }) : baseWorld

	return initialSpawn(worldToReturn)
}

export const addEntity = (world: World, comps: Record<string, unknown>): World =>
	merge(world, { nextId: world.nextId + 1, entities: [...world.entities, { id: world.nextId, ...comps }] })

export const updateEntities = (pred: (e: Entity) => boolean, updater: (e: Entity) => Entity, world: World): World =>
	assoc(
		world,
		'entities',
		world.entities.map((e) => (pred(e) ? updater(e) : e))
	)

export const removeEntities = (pred: (e: Entity) => boolean, world: World): World =>
	assoc(
		world,
		'entities',
		world.entities.filter((e) => !pred(e))
	)

import { Position, Rect, Velocity } from '../../ecs/components'
import type { World } from '../../ecs/types'
import { pipe } from '../../ecs/utils'
import { addEntity } from '../../ecs/world'
import { Enemy, Player } from '../components'
import {
	ENEMY_GRID_MARGIN_X,
	ENEMY_GRID_MARGIN_Y,
	ENEMY_Y_GAP,
	FLOOR_Y,
	PLAYER_OFFSET_X,
	SHIP_H,
	SHIP_W,
} from '../config'

type GridPositions = { startX: number; stepX: number; startY: number; stepY: number }

// PLAYER
export const SpawnPlayer = (w: World): World =>
	addEntity(w, {
		...Player(),
		...Position(w.size.w / 2 - PLAYER_OFFSET_X, w.size.h - FLOOR_Y),
		...Velocity(0, 0),
		...Rect(SHIP_W, SHIP_H),
	})

// ENEMIES
const calculateGrid = (width: number, cols: number): GridPositions => {
	// X
	const availableSpaceX = width - 2 * ENEMY_GRID_MARGIN_X - cols * SHIP_W
	const stepX = cols === 1 ? 0 : Math.max(0, availableSpaceX / (cols - 1) + SHIP_W)
	const startX = cols === 1 ? Math.round((width - SHIP_W) / 2) : ENEMY_GRID_MARGIN_X

	// Y
	const startY = ENEMY_GRID_MARGIN_Y
	const stepY = SHIP_H + ENEMY_Y_GAP

	return { startX, startY, stepX, stepY }
}

export const SpawnEnemies = (w: World): World => {
	const { rows, columns } = w.resources.enemies
	const { startX, startY, stepX, stepY } = calculateGrid(w.size.w, columns)

	let enemyArray = []
	let currentPosX = startX
	let currentPosY = startY

	for (let i = 0; i < rows * columns; i++) {
		enemyArray.push({
			...Enemy(),
			...Velocity(0, 50),
			...Position(currentPosX, currentPosY),
			...Rect(SHIP_W, SHIP_H),
		})

		const endOfRow = (i + 1) % columns === 0
		currentPosX = endOfRow ? startX : currentPosX + stepX
		currentPosY = endOfRow ? currentPosY + stepY : currentPosY
	}

	return enemyArray.reduce((acc, comps) => addEntity(acc, comps), w)
}

// INITIAL SPAWN
export const InitialSpawn: (w: World) => World = pipe(SpawnPlayer, SpawnEnemies)

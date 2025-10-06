import { Position, Rect, Velocity } from '../../ecs/components'
import type { World } from '../../ecs/types'
import { pipe } from '../../ecs/utils'
import { addEntity } from '../../ecs/world'
import { Enemy, Player } from '../components'

type GridPositions = { startX: number; stepX: number; startY: number; stepY: number }

// PLAYER
export const SpawnPlayer = (w: World): World => {
	const { x, y } = w.resources.player.startPosition
	const { w: width, h: height } = w.resources.objects.ship
	return addEntity(w, {
		...Player(),
		...Position(x, y),
		...Velocity(0, 0),
		...Rect(width, height),
	})
}
// ENEMIES
const calculateEnemyGrid = (gridParams: {
	width: number
	columns: number
	gridMarginX: number
	gridMarginY: number
	gridGapY: number
	shipWidth: number
	shipHeight: number
}): GridPositions => {
	const { width, columns, gridGapY, gridMarginX, gridMarginY, shipHeight, shipWidth } = gridParams
	// X
	const availableSpaceX = width - 2 * gridMarginX - columns * shipWidth
	const stepX = columns === 1 ? 0 : Math.max(0, availableSpaceX / (columns - 1) + shipWidth)
	const startX = columns === 1 ? Math.round((width - shipWidth) / 2) : gridMarginX

	// Y
	const startY = gridMarginY
	const stepY = shipHeight + gridGapY

	return { startX, startY, stepX, stepY }
}

export const SpawnEnemies = (w: World): World => {
	const { rows, columns, speedY } = w.resources.enemies
	const { w: shipWidth, h: shipHeight } = w.resources.objects.ship
	const { gridMarginX, gridMarginY, gridGapY } = w.resources.enemies.grid
	const { startX, startY, stepX, stepY } = calculateEnemyGrid({
		width: w.size.w,
		columns,
		shipHeight,
		shipWidth,
		gridMarginX,
		gridMarginY,
		gridGapY,
	})

	let enemyArray = []
	let currentPosX = startX
	let currentPosY = startY

	for (let i = 0; i < rows * columns; i++) {
		enemyArray.push({
			...Enemy(),
			...Velocity(0, speedY),
			...Position(currentPosX, currentPosY),
			...Rect(shipWidth, shipHeight),
		})

		const endOfRow = (i + 1) % columns === 0
		currentPosX = endOfRow ? startX : currentPosX + stepX
		currentPosY = endOfRow ? currentPosY + stepY : currentPosY
	}

	return enemyArray.reduce((acc, comps) => addEntity(acc, comps), w)
}

// INITIAL SPAWN
export const initialSpawn: (w: World) => World = pipe(SpawnPlayer, SpawnEnemies)

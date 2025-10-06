import type { CollisionEntity, World } from '../../ecs/types'
import { merge } from '../../ecs/utils'
import { bootstrapWorld } from '../../ecs/world'
import { EntityType } from '../components'
import { checkCollision } from './utils/collision'

export const GameStateSystem = (w: World): World => {
	if (w.resources.gameOver) return w
	const entities = w.entities
	const player = entities.find((entity) => entity.type === EntityType.PLAYER)
	const gameOverCondition = (entities as CollisionEntity[]).some(
		(entity) =>
			entity.type !== EntityType.PLAYER &&
			(entity.position.y + entity.rect.h >= w.resources.map.floor ||
				(!!player && checkCollision(entity, player as CollisionEntity)))
	)
	if (gameOverCondition) {
		return merge(w, { resources: merge(w.resources, { gameOver: true }) })
	}
	if (w.resources.enemies.count === 0) {
		const newCols = w.resources.enemies.columns + 1
		const newRows = w.resources.enemies.rows + 1

		return bootstrapWorld(
			w.size.w,
			w.size.h,
			merge(w.resources, {
				level: w.resources.level + 1,
				enemies: {
					...w.resources.enemies,
					columns: newCols,
					rows: newRows,
					count: newRows * newCols,
				},
			})
		)
	}
	return w
}

export const ResetSystem = (w: World) => {
	const playerReset = w.resources.input.justPressed.has('KeyR')
	if (playerReset) {
		return bootstrapWorld(w.size.w, w.size.h)
	}
	return w
}

export const FreezeOnGameOverSystem = (w: World): World => {
	if (!w.resources.gameOver) return w
	return merge(w, {
		entities: w.entities.map((e) => (e.velocity ? { ...e, velocity: { vx: 0, vy: 0 } } : e)),
	})
}

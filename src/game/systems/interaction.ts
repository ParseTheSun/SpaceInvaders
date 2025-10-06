import type { CollisionEntity, World } from '../../ecs/types'
import { merge, pipe } from '../../ecs/utils'
import { removeEntities } from '../../ecs/world'
import { EntityType } from '../components'
import { checkCollision } from './utils/collision'

export const EntityInteractionSystem = (w: World) => {
	let interactionFunctions: Array<(w: World) => World> = []
	const idsToRemove = new Set<number>()
	const hitEnemyIds = new Set<number>()
	const entities = w.entities
	const projectileEntities = entities.filter((e) => e.type === EntityType.PROJECTILE)
	const enemyEntities = entities.filter((e) => e.type === EntityType.ENEMY)

	for (let projectile of projectileEntities) {
		const enemyToRemove = enemyEntities.find((enemy) =>
			checkCollision(enemy as CollisionEntity, projectile as CollisionEntity)
		)
		if (enemyToRemove) {
			idsToRemove.add(enemyToRemove?.id).add(projectile.id)
			hitEnemyIds.add(enemyToRemove?.id)
		} else if (projectile.position.y <= w.resources.map.ceil) {
			idsToRemove.add(projectile.id)
		}
	}

	if (idsToRemove.size > 0) interactionFunctions.push((w) => removeEntities((e) => idsToRemove.has(e.id), w))
	if (hitEnemyIds.size > 0)
		interactionFunctions.push((w) =>
			merge(w, {
				resources: merge(merge(w.resources, { score: w.resources.score + 10 * hitEnemyIds.size }), {
					enemies: merge(w.resources.enemies, {
						count: Math.max(0, w.resources.enemies.count - hitEnemyIds.size),
					}),
				}),
			})
		)

	return pipe<World>(...interactionFunctions)(w)
}

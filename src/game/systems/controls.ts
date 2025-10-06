import { Position, Rect, Velocity } from '../../ecs/components'
import type { Entity, World } from '../../ecs/types'
import { merge, pipe } from '../../ecs/utils'
import { addEntity, updateEntities } from '../../ecs/world'
import { EntityType, Projectile } from '../components'

export const PlayerControlSystem = (w: World): World => {
	const inp = w.resources.input
	const playerSpeed = w.resources.player.speed
	const vx = (inp.pressed.has('ArrowLeft') ? -playerSpeed : 0) + (inp.pressed.has('ArrowRight') ? playerSpeed : 0)

	const controlFunctions: Array<(w: World) => World> = []

	if (inp.justPressed.has('Space')) {
		const { x: playerPosX, y: playerPosY } = w.entities.find((e) => e.type === EntityType.PLAYER)?.position
		const projectileX = playerPosX + w.resources.objects.ship.w / 2
		const projectileY = playerPosY
		const { w: projectileWidth, h: projectileHeight } = w.resources.objects.bullet

		controlFunctions.push((w) =>
			addEntity(w, {
				...Projectile(),
				...Position(projectileX, projectileY - 10),
				...Velocity(0, -100),
				...Rect(projectileWidth, projectileHeight),
			})
		)
	}
	controlFunctions.push((w) =>
		updateEntities(
			(e: Entity) => e.type === EntityType.PLAYER && e.velocity,
			(e: Entity) => merge(e, { velocity: merge(e.velocity, { vx }) }),
			w
		)
	)

	return pipe(...controlFunctions)(w)
}

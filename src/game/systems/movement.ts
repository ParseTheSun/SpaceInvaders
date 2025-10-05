import type { Entity, World } from '../../ecs/types'
import { merge } from '../../ecs/utils'
import { updateWhere } from '../../ecs/world'
import { CEILING_Y, FLOOR_Y, PLAYER_SPEED_X } from '../config'

export const PlayerControlSystem = (w: World): World => {
	const inp = w.resources.input
	const vx = (inp.pressed.has('ArrowLeft') ? -PLAYER_SPEED_X : 0) + (inp.pressed.has('ArrowRight') ? PLAYER_SPEED_X : 0)

	return updateWhere(
		(e: Entity) => e.player && e.velocity,
		(e: Entity) => merge(e, { velocity: merge(e.velocity, { vx }) }),
		w
	)
}

export const PhysicsSystem = (w: World): World => {
	const dt = w.time.dt
	return merge(w, {
		entities: w.entities.map((e: Entity) => {
			if (e.position && e.velocity) {
				let x = e.position.x + e.velocity.vx * dt
				let y = e.position.y + e.velocity.vy * dt
				if (e.rect) {
					const maxX = w.size.w - e.rect.w
					const maxY = w.size.h - FLOOR_Y - e.rect.h
					const minY = CEILING_Y
					x = Math.max(0, Math.min(maxX, x))
					y = Math.max(minY, Math.min(maxY, y))
				}
				return merge(e, { position: { x, y } })
			}
			return e
		}),
	})
}

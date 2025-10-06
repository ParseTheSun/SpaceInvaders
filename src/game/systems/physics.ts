import type { Entity, World } from '../../ecs/types'
import { merge } from '../../ecs/utils'

export const PhysicsSystem = (w: World): World => {
	const dt = w.time.dt
	return merge(w, {
		entities: w.entities.map((e: Entity) => {
			if (e.position && e.velocity) {
				let x = e.position.x + e.velocity.vx * dt
				let y = e.position.y + e.velocity.vy * dt
				if (e.rect) {
					const maxX = w.size.w - e.rect.w
					const maxY = w.resources.map.floor - e.rect.h
					const minY = w.resources.map.ceil
					x = Math.max(0, Math.min(maxX, x))
					y = Math.max(minY, Math.min(maxY, y))
				}
				return merge(e, { position: { x, y } })
			}
			return e
		}),
	})
}

import type { World } from '../../ecs/types'
import { updateWhere } from '../../ecs/world'
import { PLAYER_SPEED } from '../config'

export const PlayerControlSystem = (w: World): World => {
	const inp = w.resources.input
	const vx = (inp.pressed.has('ArrowLeft') ? -PLAYER_SPEED : 0) + (inp.pressed.has('ArrowRight') ? PLAYER_SPEED : 0)

	return updateWhere(
		(e) => (e as any).player && (e as any).velocity,
		(e) => ({ ...e, velocity: { ...(e as any).velocity, vx } }),
		w
	)
}

export const PhysicsSystem = (w: World): World => {
	const dt = w.time.dt
	return {
		...w,
		entities: w.entities.map((e) => {
			if ((e as any).position && (e as any).velocity) {
				let x = (e as any).position.x + (e as any).velocity.vx * dt
				let y = (e as any).position.y + (e as any).velocity.vy * dt
				if ((e as any).rect && (e as any).player) {
					const maxX = w.size.w - (e as any).rect.w
					x = Math.max(0, Math.min(maxX, x))
				}
				return { ...e, position: { x, y } }
			}
			return e
		}),
	}
}

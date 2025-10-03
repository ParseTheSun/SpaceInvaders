import type { World } from '../../ecs/types'

export const makeRenderSystem =
	(ctx: CanvasRenderingContext2D) =>
	(w: World): World => {
		ctx.clearRect(0, 0, w.size.w, w.size.h)
		// Background
		ctx.fillStyle = '#0c1429'
		ctx.fillRect(0, 0, w.size.w, w.size.h)
		// Entities
		for (const e of w.entities) {
			if ((e as any).position && (e as any).rect) {
				const isPlayer = (e as any).player
				ctx.fillStyle = isPlayer ? '#fbbf24' : '#38bdf8'
				ctx.fillRect((e as any).position.x, (e as any).position.y, (e as any).rect.w, (e as any).rect.h)
			}
		}
		// HUD
		ctx.fillStyle = '#e9f0ff'
		ctx.font = '14px system-ui, Arial'
		ctx.fillText('Space Invaders', w.size.w / 2 - 40, 20)
		return w
	}

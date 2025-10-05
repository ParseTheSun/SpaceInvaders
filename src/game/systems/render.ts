import type { World } from '../../ecs/types'
import { CEILING_Y, FLOOR_Y } from '../config'

export const makeRenderSystem =
	(ctx: CanvasRenderingContext2D) =>
	(w: World): World => {
		ctx.clearRect(0, 0, w.size.w, w.size.h)

		// Background
		ctx.fillStyle = '#0c1429'
		ctx.fillRect(0, 0, w.size.w, w.size.h)

		// Entities
		for (const e of w.entities) {
			if (e.position && e.rect) {
				const isPlayer = e.player
				ctx.fillStyle = isPlayer ? '#fbbf24' : '#38bdf8'
				ctx.fillRect(e.position.x, e.position.y, e.rect.w, e.rect.h)
			}
		}
		// HUD
		ctx.fillStyle = '#e9f0ff'
		ctx.font = '14px system-ui, Arial'
		ctx.fillText('Space Invaders', w.size.w / 2 - 40, 20)

		// FLOOR
		ctx.fillStyle = '#040d21'
		ctx.fillRect(0, w.size.h - FLOOR_Y, w.size.w, w.size.h)

		// Ceiling
		ctx.strokeStyle = '#e9f0ff'
		ctx.beginPath()
		ctx.moveTo(0, CEILING_Y)
		ctx.lineTo(w.size.w, CEILING_Y)
		ctx.stroke()
		return w
	}

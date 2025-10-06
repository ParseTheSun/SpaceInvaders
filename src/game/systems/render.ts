import type { World } from '../../ecs/types'
import { EntityType } from '../components'

const EntityColors = {
	[EntityType.PLAYER]: ' #fbbf24',
	[EntityType.ENEMY]: '#38bdf8',
	[EntityType.PROJECTILE]: '#fff',
}

export const makeRenderSystem =
	(ctx: CanvasRenderingContext2D) =>
	(w: World): World => {
		ctx.clearRect(0, 0, w.size.w, w.size.h)

		// Background
		ctx.fillStyle = '#0c1429'
		ctx.fillRect(0, 0, w.size.w, w.size.h)

		// FLOOR
		ctx.fillStyle = '#040d21'
		ctx.fillRect(0, w.resources.map.floor, w.size.w, w.size.h)

		// Ceiling
		ctx.strokeStyle = '#040d21'
		ctx.beginPath()
		ctx.moveTo(0, w.resources.map.ceil)
		ctx.lineTo(w.size.w, w.resources.map.ceil)
		ctx.stroke()

		// Entities
		for (const e of w.entities) {
			if (e.position && e.rect) {
				ctx.fillStyle = EntityColors[e.type as EntityType]
				ctx.fillRect(e.position.x, e.position.y, e.rect.w, e.rect.h)
			}
		}

		// HUD
		// Game name
		ctx.fillStyle = '#e9f0ff'
		ctx.font = '18px system-ui, Arial'
		ctx.fillText('SPACE INVADERS', w.size.w / 2 - 63, 20)
		// level
		ctx.fillStyle = '#e9f0ff'
		ctx.font = '18px system-ui, Arial'
		ctx.fillText(`Level: ${w.resources.level}`, 30, 20)
		// score
		ctx.fillStyle = '#e9f0ff'
		ctx.font = '18px system-ui, Arial'
		ctx.fillText(`Score: ${w.resources.score}`, w.size.w - 90, 20)

		// GAME OVER
		if (w.resources.gameOver) {
			ctx.fillStyle = ctx.fillStyle = '#e9f0ff'
			ctx.font = '32px system-ui, Arial'
			ctx.fillText('GAME OVER - Press R To Restart', 100, w.size.h / 2)
			// level
			ctx.fillStyle = '#e9f0ff'
			ctx.font = '24px system-ui, Arial'
			ctx.fillText(`Highest Level: ${w.resources.level}`, 100, w.size.h / 2 + 50)
			// High Score
			ctx.fillStyle = '#e9f0ff'
			ctx.font = '24px system-ui, Arial'
			ctx.fillText(`High Score: ${w.resources.score}`, w.size.w - 250, w.size.h / 2 + 50)
		}

		return w
	}

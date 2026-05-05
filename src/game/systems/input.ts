import type { World } from '../../ecs/types'
import { merge } from '../../ecs/utils'

const liveInput = { pressed: new Set<string>(), justPressed: new Set<string>() }

const down = (c: string) => {
	if (liveInput.pressed.has(c)) return
	liveInput.pressed.add(c)
	liveInput.justPressed.add(c)
}
const up = (c: string) => {
	liveInput.pressed.delete(c)
}

export const attachInputListeners = () => {
	window.addEventListener('keydown', (e) => {
		down(e.code)
		if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'].includes(e.code)) e.preventDefault()
	})
	window.addEventListener('keyup', (e) => {
		up(e.code)
	})
}

export const InputSystem = (w: World): World => {
	const next = {
		pressed: new Set(liveInput.pressed),
		justPressed: new Set(liveInput.justPressed),
	}
	liveInput.justPressed.clear()
	return merge(w, { resources: merge(w.resources, { input: next }) })
}

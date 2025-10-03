import './style.css'
import { createWorld, addEntity } from './ecs/world'
import type { System } from './ecs/types'
import { Position, Velocity, Rect } from './ecs/components'
import { InputSystem, attachInputListeners } from './game/systems/input'
import { PlayerControlSystem, PhysicsSystem } from './game/systems/movement'
import { makeRenderSystem } from './game/systems/render'
import { Player } from './game/components'

const canvas = document.getElementById('game') as HTMLCanvasElement
const ctx = canvas.getContext('2d')!
attachInputListeners()

let world = createWorld(canvas.width, canvas.height)

world = addEntity(world, {
	...Player(),
	...Position(world.size.w / 2 - 18, world.size.h - 56),
	...Velocity(0, 0),
	...Rect(36, 12),
})

const systems: System[] = [InputSystem, PlayerControlSystem, PhysicsSystem, makeRenderSystem(ctx)]

let last = performance.now()

function frame(now: number) {
	const dt = Math.min(1 / 30, (now - last) / 1000)
	last = now
	world = systems.reduce((w, sys) => sys({ ...w, time: { now: w.time.now + dt, dt } }), world)
	requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

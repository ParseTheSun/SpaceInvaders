import './style.css'
import { createWorld } from './ecs/world'
import type { System } from './ecs/types'
import { InputSystem, attachInputListeners } from './game/systems/input'
import { PlayerControlSystem, PhysicsSystem } from './game/systems/movement'
import { makeRenderSystem } from './game/systems/render'
import { InitialSpawn } from './game/systems/spawn'

const canvas = document.getElementById('game') as HTMLCanvasElement
const ctx = canvas.getContext('2d')!
attachInputListeners()

let world = createWorld(canvas.width, canvas.height)

world = InitialSpawn(world)

const systems: System[] = [InputSystem, PlayerControlSystem, PhysicsSystem, makeRenderSystem(ctx)]

let last = performance.now()

function frame(now: number) {
	const dt = Math.min(1 / 30, (now - last) / 1000)
	last = now
	world = systems.reduce((w, sys) => sys({ ...w, time: { now: w.time.now + dt, dt } }), world)
	requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

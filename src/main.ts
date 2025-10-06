import './style.css'
import { bootstrapWorld } from './ecs/world'
import type { System } from './ecs/types'
import { InputSystem, attachInputListeners } from './game/systems/input'
import { PhysicsSystem } from './game/systems/physics'
import { makeRenderSystem } from './game/systems/render'
import { FreezeOnGameOverSystem, GameStateSystem, ResetSystem } from './game/systems/gameState'
import { PlayerControlSystem } from './game/systems/controls'
import { merge } from './ecs/utils'
import { EntityInteractionSystem } from './game/systems/interaction'

const canvas = document.getElementById('game') as HTMLCanvasElement
const ctx = canvas.getContext('2d')!
attachInputListeners()

let world = bootstrapWorld(canvas.width, canvas.height)

const systems: System[] = [
	InputSystem,
	ResetSystem,
	PlayerControlSystem,
	PhysicsSystem,
	EntityInteractionSystem,
	GameStateSystem,
	FreezeOnGameOverSystem,
	makeRenderSystem(ctx),
]

let last = performance.now()

function frame(now: number) {
	const dt = Math.min(1 / 30, (now - last) / 1000)
	last = now
	world = systems.reduce((w, sys) => sys(merge(w, { time: { now: w.time.now + dt, dt } })), world)
	requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

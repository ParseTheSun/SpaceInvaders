import type { CollisionEntity } from '../../../ecs/types'

export const checkCollision = (A: CollisionEntity, B: CollisionEntity): boolean => {
	const { x: aX, y: aY } = A.position
	const { w: aW, h: aH } = A.rect
	const { x: bX, y: bY } = B.position
	const { w: bW, h: bH } = B.rect

	return aX < bX + bW && aX + aW > bX && aY < bY + bH && aY + aH > bY
}

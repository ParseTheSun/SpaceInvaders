export enum EntityType {
	PLAYER = 'player',
	ENEMY = 'enemy',
	PROJECTILE = 'projectile',
}

export const Player = () => ({ type: EntityType.PLAYER })
export const Enemy = () => ({ type: EntityType.ENEMY })
export const Projectile = () => ({ type: EntityType.PROJECTILE })

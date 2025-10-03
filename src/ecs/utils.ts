export const merge = <A extends object, B extends object>(a: A, b: B) => ({ ...a, ...b })
export const assoc = <A extends object, K extends string, V>(o: A, k: K, v: V) => ({ ...(o as any), [k]: v })

export const pipe =
	<T>(...fns: Array<(x: T) => T>) =>
	(x: T) =>
		fns.reduce((v, f) => f(v), x)

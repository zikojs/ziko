
import { mapfun } from '../../../math/mapfun/index.js'
import { useState } from '../use-state/index.js'

const useReactive = (initialObject) => {
    const states = mapfun(
        value => {
            const state = useState(value)
            Object.defineProperty(state, '__mapfun__', {
                value: true
            })
            return state
        },
        initialObject
    )

    const getters = mapfun(
        ([get]) => get,
        states
    )

    const setters = mapfun(
        ([, set]) => set,
        states
    )

    const setter = (updates) => {
        const update = (target, values) => {
            if (typeof target === 'function') {
                target(values)
                return
            }

            if (!values || typeof values !== 'object') return

            Object.keys(values).forEach(key => {
                if (
                    Object.hasOwn(target, key) &&
                    values[key] !== undefined
                ) {
                    update(target[key], values[key])
                }
            })
        }

        update(setters, updates)
    }

    return [getters, setter]
}

export { useReactive }

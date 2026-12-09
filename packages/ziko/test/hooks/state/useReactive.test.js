
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useReactive, isStateGetter } from 'ziko/hooks'
import { tags } from 'ziko/dom'

describe('useReactive', () => {
    /* Initialization */

    it('should create reactive states from an object', () => {
        const [profile] = useReactive({
            name: 'Zakaria',
            age: 28
        })

        expect(isStateGetter(profile.name)).toBe(true)
        expect(isStateGetter(profile.age)).toBe(true)

        expect(profile.name().value).toBe('Zakaria')
        expect(profile.age().value).toBe(28)
    })

    it('should create reactive states from nested objects', () => {
        const [profile] = useReactive({
            name: 'Zakaria',
            settings: {
                theme: 'dark',
                notifications: true
            }
        })

        expect(profile.name().value).toBe('Zakaria')
        expect(profile.settings.theme().value).toBe('dark')
        expect(profile.settings.notifications().value).toBe(true)
    })

    it('should support arrays inside objects', () => {
        const [data] = useReactive({
            values: [1, 2, 3]
        })

        expect(isStateGetter(data.values[0])).toBe(true)
        expect(data.values[0]().value).toBe(1)
        expect(data.values[1]().value).toBe(2)
        expect(data.values[2]().value).toBe(3)
    })

    /* Updates */

    it('should update a single property', () => {
        const [profile, setProfile] = useReactive({
            name: 'Zakaria',
            age: 28
        })

        setProfile({ name: 'John' })

        expect(profile.name().value).toBe('John')
        expect(profile.age().value).toBe(28)
    })

    it('should update nested properties', () => {
        const [profile, setProfile] = useReactive({
            settings: {
                theme: 'dark',
                notifications: true
            }
        })

        setProfile({
            settings: {
                theme: 'light'
            }
        })

        expect(profile.settings.theme().value).toBe('light')
        expect(profile.settings.notifications().value).toBe(true)
    })

    it('should support functional updates', () => {
        const [profile, setProfile] = useReactive({
            age: 28,
            settings: {
                theme: 'dark',
                notifications: true
            }
        })

        setProfile({
            age: age => age + 1,
            settings: {
                theme: theme =>
                    theme === 'dark' ? 'light' : 'dark',
                notifications: value => !value
            }
        })

        expect(profile.age().value).toBe(29)
        expect(profile.settings.theme().value).toBe('light')
        expect(profile.settings.notifications().value).toBe(false)
    })

    it('should ignore undefined update values', () => {
        const [profile, setProfile] = useReactive({
            name: 'Zakaria',
            age: 28
        })

        setProfile({
            name: undefined,
            age: 30
        })

        expect(profile.name().value).toBe('Zakaria')
        expect(profile.age().value).toBe(30)
    })

    it('should ignore unknown properties', () => {
        const [profile, setProfile] = useReactive({
            name: 'Zakaria'
        })

        setProfile({
            name: 'John',
            unknown: 'value'
        })

        expect(profile.name().value).toBe('John')
        expect(profile.unknown).toBeUndefined()
    })

    it('should update array elements', () => {
        const [data, setData] = useReactive({
            values: [1, 2, 3]
        })

        setData({
            values: {
                1: 42
            }
        })

        expect(data.values[0]().value).toBe(1)
        expect(data.values[1]().value).toBe(42)
        expect(data.values[2]().value).toBe(3)
    })

    /* Subscriptions */

    it('should notify subscribers after an update', () => {
        const [profile, setProfile] = useReactive({
            name: 'Zakaria'
        })

        const callback = vi.fn()

        profile.name()._subscribe(callback)

        setProfile({ name: 'John' })

        expect(callback).toHaveBeenCalledWith('John')
    })

    it('should support multiple subscribers', () => {
        const [profile, setProfile] = useReactive({
            name: 'Zakaria'
        })

        const first = vi.fn()
        const second = vi.fn()

        profile.name()._subscribe(first)
        profile.name()._subscribe(second)

        setProfile({ name: 'John' })

        expect(first).toHaveBeenCalledWith('John')
        expect(second).toHaveBeenCalledWith('John')
    })

    it('should not notify subscribers when the value is unchanged', () => {
        const [profile, setProfile] = useReactive({
            name: 'Zakaria'
        })

        const callback = vi.fn()

        profile.name()._subscribe(callback)

        setProfile({ name: 'Zakaria' })

        expect(callback).not.toHaveBeenCalled()
    })

    it('should return an unsubscribe function from a getter subscription', () => {
        const [profile, setProfile] = useReactive({
            name: 'Zakaria'
        })

        const callback = vi.fn()
        const unsubscribe = profile.name()._subscribe(callback)

        unsubscribe()
        setProfile({ name: 'John' })

        expect(callback).not.toHaveBeenCalled()
    })

    /* Return value */

    it('should return getters and a setter', () => {
        const result = useReactive({
            name: 'Zakaria'
        })

        expect(result).toHaveLength(2)
        expect(typeof result[1]).toBe('function')
    })

    it('should support an empty object', () => {
        const [getters, setter] = useReactive({})

        expect(getters).toEqual({})
        expect(typeof setter).toBe('function')
    })

    /* UIElement integration */

    describe('with tags and UIElement', () => {
        let container

        beforeEach(() => {
            container = document.createElement('div')
            document.body.appendChild(container)
        })

        it('should render reactive properties', () => {
            const [profile, setProfile] = useReactive({
                name: 'Zakaria'
            })

            const element = tags.p(profile.name).mount(container)

            expect(element.text).toBe('Zakaria')

            setProfile({ name: 'John' })

            expect(element.text).toBe('John')
        })

        it('should support multiple reactive properties in nested tags', () => {
            const [profile, setProfile] = useReactive({
                name: 'Zakaria',
                age: 28
            })

            const element = tags.div(
                tags.h2(profile.name),
                tags.p(profile.age)
            ).mount(container)

            expect(element.text).toBe('Zakaria28')

            setProfile({
                name: 'John',
                age: 30
            })

            expect(element.text).toBe('John30')
        })

        it('should update only the changed property in the UI', () => {
            const [profile, setProfile] = useReactive({
                name: 'Zakaria',
                age: 28
            })

            const element = tags.div(
                tags.p(profile.name),
                tags.p(profile.age)
            ).mount(container)

            setProfile({ name: 'John' })

            expect(element.element.children[0].textContent).toBe('John')
            expect(element.element.children[1].textContent).toBe('28')
        })
    })
})

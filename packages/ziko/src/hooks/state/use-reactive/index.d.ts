
import { useState } from '../use-state'

type StateGetter<T> = ReturnType<typeof useState<T>>[0]

/**
 * Recursively transforms an object into a tree of reactive getters.
 * Arrays and other non-plain objects are treated as reactive leaves.
 */
export type ReactiveGetters<T> =
    T extends readonly unknown[]
        ? StateGetter<T>
        : T extends object
            ? { [K in keyof T]: ReactiveGetters<T[K]> }
            : StateGetter<T>

/**
 * Allows partial updates at any nesting level.
 * Each leaf accepts either a value or an updater function.
 */
export type DeepPartial<T> =
    T extends readonly unknown[]
        ? T | ((previous: T) => T)
        : T extends object
            ? { [K in keyof T]?: DeepPartial<T[K]> }
            : T | ((previous: T) => T)

/**
 * Creates a deeply reactive state tree.
 *
 * @param initialObject - Initial object used to create reactive states.
 *
 * @returns A tuple containing:
 * - getters: A reactive getter tree preserving the initial structure.
 * - setter: A function supporting deep partial and functional updates.
 *
 * @example
 * ```js
 * import { tags } from 'ziko/dom'
 * import { useReactive } from 'ziko/hooks'
 *
 * const { div, h2, ul, li, input, button } = tags
 *
 * const [profile, setProfile] = useReactive({
 *     name: 'Zakaria',
 *     age: 28,
 *     settings: {
 *         theme: 'dark',
 *         notifications: true
 *     }
 * })
 *
 * const nameInput = input({
 *     value: 'Zakaria',
 *     placeholder: 'Name'
 * })
 *
 * const ageInput = input({
 *     type: 'number',
 *     value: 28
 * })
 *
 * const updateProfile = button('Update profile')
 *     .on('click', () => {
 *         setProfile({
 *             name: nameInput.element.value,
 *             age: Number(ageInput.element.value)
 *         })
 *     })
 *
 * const toggleTheme = button('Toggle theme')
 *     .on('click', () => {
 *         setProfile({
 *             settings: {
 *                 theme: setting =>
 *                     setting === 'dark' ? 'light' : 'dark'
 *             }
 *         })
 *     })
 *
 * const toggleNotifications = button('Toggle notifications')
 *     .on('click', () => {
 *         setProfile({
 *             settings: {
 *                 notifications: notif => !notif
 *             }
 *         })
 *     })
 *
 * export default () => div(
 *     h2('Profile editor'),
 *     nameInput,
 *     ageInput,
 *     updateProfile,
 *     h2('Profile'),
 *     ul(
 *         li('Name: ', profile.name),
 *         li('Age: ', profile.age),
 *         li('Theme: ', profile.settings.theme),
 *         li('Notifications: ', profile.settings.notifications)
 *     ),
 *     toggleTheme,
 *     toggleNotifications
 * )
 * ```
 */
export declare function useReactive<T extends object>(
    initialObject: T
): [
    getters: ReactiveGetters<T>,
    setter: (updates: DeepPartial<T>) => void
]

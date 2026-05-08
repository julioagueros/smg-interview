/**
 * Ambient type declarations for Jest globals.
 *
 * These are auto-injected by the jest runtime. This file tells TypeScript
 * about them so test files don't need to import from '@jest/globals'.
 *
 * If you add @types/jest to devDependencies this file can be removed.
 */
import type { Mock, SpyInstance } from 'jest-mock'

type AnyFunction = (...args: any[]) => any

declare global {
  // ── Test Structure ───────────────────────────────────────────────────────
  const describe: (name: string, fn: () => void) => void
  const it: (name: string, fn: () => void | Promise<void>, timeout?: number) => void
  const test: (name: string, fn: () => void | Promise<void>, timeout?: number) => void
  const xdescribe: (name: string, fn: () => void) => void
  const xit: (name: string, fn: () => void | Promise<void>, timeout?: number) => void
  const xtest: (name: string, fn: () => void | Promise<void>, timeout?: number) => void
  const fdescribe: (name: string, fn: () => void) => void
  const fit: (name: string, fn: () => void | Promise<void>, timeout?: number) => void

  // ── Lifecycle ─────────────────────────────────────────────────────────────
  const beforeAll: (fn: () => void | Promise<void>, timeout?: number) => void
  const afterAll: (fn: () => void | Promise<void>, timeout?: number) => void
  const beforeEach: (fn: () => void | Promise<void>, timeout?: number) => void
  const afterEach: (fn: () => void | Promise<void>, timeout?: number) => void

  // ── expect ────────────────────────────────────────────────────────────────
  const expect: import('@jest/expect').JestExpect

  // ── jest namespace ────────────────────────────────────────────────────────
  namespace jest {
    type Mock<T extends AnyFunction = AnyFunction> = import('jest-mock').Mock<T>
    type SpiedFunction<T extends AnyFunction> = import('jest-mock').SpyInstance<
      ReturnType<T>,
      Parameters<T>
    >

    function fn(): Mock
    function fn<T extends AnyFunction>(implementation?: T): Mock<T>
    function spyOn<T extends object, K extends keyof T>(
      object: T,
      method: K
    ): SpyInstance

    function clearAllMocks(): typeof jest
    function resetAllMocks(): typeof jest
    function restoreAllMocks(): typeof jest

    function mock(moduleName: string, factory?: () => unknown): typeof jest
    function unmock(moduleName: string): typeof jest
    function requireActual<T = unknown>(moduleName: string): T
    function requireMock<T = unknown>(moduleName: string): T

    function useFakeTimers(): typeof jest
    function useRealTimers(): typeof jest
    function runAllTimers(): void
    function runOnlyPendingTimers(): void
    function advanceTimersByTime(msToRun: number): void

    function setTimeout(timeout: number): typeof jest
  }
}

export {}

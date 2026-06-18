import { useCallback, useEffect, useState } from 'react'

/**
 * localStorage と同期する状態フック。
 * - 初回はデフォルト値（または保存済み値）で起動する
 * - 値が変わるたびに localStorage に保存する
 * - パースに失敗してもアプリが落ちないようにする
 */
export function useLocalStorage<T>(
  key: string,
  defaultValue: T
): [T, (value: T | ((prev: T) => T)) => void] {
  const [state, setState] = useState<T>(() => {
    if (typeof window === 'undefined') return defaultValue
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return defaultValue
      return JSON.parse(raw) as T
    } catch {
      return defaultValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch {
      // 保存失敗（容量超過など）は無視して動作継続
    }
  }, [key, state])

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    setState((prev) =>
      typeof value === 'function' ? (value as (p: T) => T)(prev) : value
    )
  }, [])

  return [state, setValue]
}

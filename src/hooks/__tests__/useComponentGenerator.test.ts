import { renderHook, act } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { useComponentGenerator } from '../useComponentGenerator'

const mockCode = 'const Button = () => <button>Click</button>;\nrender(<Button />);'

beforeEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('useComponentGenerator', () => {
  it('초기 상태는 컴포넌트 없음, 로딩 없음, 에러 없음', () => {
    const { result } = renderHook(() => useComponentGenerator())
    expect(result.current.components).toEqual([])
    expect(result.current.isLoading).toBe(false)
    expect(result.current.error).toBeNull()
  })

  it('generate 성공 시 컴포넌트가 목록 앞에 추가된다', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ code: mockCode }),
    }))

    const { result } = renderHook(() => useComponentGenerator())

    await act(async () => {
      await result.current.generate('버튼 만들어줘', undefined, 'anthropic')
    })

    expect(result.current.components).toHaveLength(1)
    expect(result.current.components[0].code).toBe(mockCode)
    expect(result.current.components[0].prompt).toBe('버튼 만들어줘')
  })

  it('generate 실패 시 error 상태가 설정된다', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ error: 'API key is required' }),
    }))

    const { result } = renderHook(() => useComponentGenerator())

    await act(async () => {
      await result.current.generate('버튼', undefined, 'google')
    })

    expect(result.current.components).toHaveLength(0)
    expect(result.current.error).toBe('API key is required')
  })

  it('removeComponent는 해당 id의 컴포넌트만 제거한다', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ code: mockCode }),
    }))

    const { result } = renderHook(() => useComponentGenerator())

    await act(async () => {
      await result.current.generate('첫 번째', undefined, 'anthropic')
      await result.current.generate('두 번째', undefined, 'anthropic')
    })

    const idToRemove = result.current.components[0].id

    act(() => {
      result.current.removeComponent(idToRemove)
    })

    expect(result.current.components).toHaveLength(1)
    expect(result.current.components[0].prompt).toBe('첫 번째')
  })

  it('clearAll은 모든 컴포넌트를 제거한다', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ code: mockCode }),
    }))

    const { result } = renderHook(() => useComponentGenerator())

    await act(async () => {
      await result.current.generate('버튼', undefined, 'anthropic')
    })

    act(() => {
      result.current.clearAll()
    })

    expect(result.current.components).toHaveLength(0)
  })
})

import { defineStore } from 'pinia'

/** 主题模式：自动跟随系统 / 手动锁定浅色 / 手动锁定深色 */
export type ThemeMode = 'auto' | 'light' | 'dark'

const STORAGE_KEY = 'theme_mode'
const VALID_MODES: ThemeMode[] = ['auto', 'light', 'dark']

// matchMedia 对象与 handler 保存在模块作用域（不放进响应式 state），
// 避免被 Pinia 的 reactive 代理后调用原生方法出现 this 绑定问题。
let mediaQuery: MediaQueryList | null = null
let systemChangeHandler: ((e: MediaQueryListEvent) => void) | null = null

/** 读取持久化模式：缺失、非法值或存储不可用时回退「自动」 */
function loadMode(): ThemeMode {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return VALID_MODES.includes(raw as ThemeMode) ? (raw as ThemeMode) : 'auto'
  } catch {
    return 'auto'
  }
}

/** 读取当前系统深浅色偏好 */
function detectSystemDark(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
      : false
  } catch {
    return false
  }
}

export const useThemeStore = defineStore('theme', {
  state: () => ({
    mode: loadMode(),
    systemDark: detectSystemDark(),
  }),
  getters: {
    // 全应用唯一判定出口：手动模式锁定结果，自动模式跟随系统
    isDark: (s) => s.mode === 'dark' || (s.mode === 'auto' && s.systemDark),
  },
  actions: {
    /** 切换模式并持久化（写入失败不影响本次会话） */
    setMode(mode: ThemeMode) {
      if (!VALID_MODES.includes(mode)) return
      this.mode = mode
      try {
        localStorage.setItem(STORAGE_KEY, mode)
      } catch {
        // 隐私模式等场景存储不可用时，保持内存中的模式即可
      }
    },
    /** 注册系统偏好监听；重复调用不会重复注册 */
    init() {
      if (mediaQuery) return
      try {
        if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
        const mq = window.matchMedia('(prefers-color-scheme: dark)')
        const handler = (e: MediaQueryListEvent) => {
          this.systemDark = e.matches
        }
        mq.addEventListener('change', handler)
        mediaQuery = mq
        systemChangeHandler = handler
        // 注册瞬间同步一次，补齐初始化与注册之间可能发生的变化
        this.systemDark = mq.matches
      } catch {
        // 浏览器不支持 matchMedia 时保持默认浅色
      }
    },
    /** 移除监听，避免卸载/热更新时泄漏 */
    dispose() {
      try {
        if (mediaQuery && systemChangeHandler) {
          mediaQuery.removeEventListener('change', systemChangeHandler)
        }
      } catch {
        // 忽略清理异常
      }
      mediaQuery = null
      systemChangeHandler = null
    },
  },
})

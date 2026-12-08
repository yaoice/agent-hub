/**
 * ECharts 以 canvas 绘制，option 中的颜色不会响应 CSS 变量；
 * 这里集中定义浅/深两套 JS 色板，供图表与由 JS 计算的视图色值订阅 isDark 使用。
 */
export interface ChartPalette {
  primary: string
  success: string
  accents: string[]
  tokenColors: Record<'space' | 'app' | 'model', string>
  axisLabel: string
  splitLine: string
  valueLabel: string
  cardBg: string
  pieColors: string[]
  areaTop: string
  areaBottom: string
}

export const CHART_PALETTES: Record<'light' | 'dark', ChartPalette> = {
  light: {
    primary: '#4f6ef7',
    success: '#52c41a',
    accents: ['#4f6ef7', '#10b981', '#9ca3af', '#7c3aed', '#22c55e', '#f59e0b'],
    tokenColors: { space: '#4f6ef7', app: '#7c3aed', model: '#10b981' },
    axisLabel: '#5a6072',
    splitLine: '#f0f2f7',
    valueLabel: '#909399',
    cardBg: '#fff',
    pieColors: [
      '#4f6ef7',
      '#7c3aed',
      '#10b981',
      '#f59e0b',
      '#ef4444',
      '#06b6d4',
      '#ec4899',
      '#84cc16',
      '#9ca3af',
    ],
    areaTop: 'rgba(79,110,247,0.25)',
    areaBottom: 'rgba(79,110,247,0.02)',
  },
  dark: {
    // 深色底上提亮主色，保证对比度
    primary: '#7c93ff',
    success: '#73d13d',
    accents: ['#7c93ff', '#34d399', '#9ca3af', '#a78bfa', '#4ade80', '#fbbf24'],
    tokenColors: { space: '#7c93ff', app: '#a78bfa', model: '#34d399' },
    axisLabel: '#a6adbf',
    splitLine: '#2b3346',
    valueLabel: '#8d94a7',
    cardBg: '#1e2534',
    pieColors: [
      '#7c93ff',
      '#a78bfa',
      '#34d399',
      '#fbbf24',
      '#f87171',
      '#22d3ee',
      '#f472b6',
      '#a3e635',
      '#9ca3af',
    ],
    areaTop: 'rgba(124,147,255,0.30)',
    areaBottom: 'rgba(124,147,255,0.02)',
  },
}

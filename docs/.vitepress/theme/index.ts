import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CustomLayout from './CustomLayout.vue'
import './editorial.css'

export default {
  extends: DefaultTheme,
  Layout: CustomLayout,
} satisfies Theme

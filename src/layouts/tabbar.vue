<!--
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /museum-wechat/src/layouts/tabbar.vue
 *  
-->
<template>
  <wd-config-provider :themeVars="themeVars">
    <slot />
    <!-- 注意下面，多了一个自定义tabbar -->
    <fg-tabbar v-show="useSysStore().isShowTabbar" />
    <wd-toast />
    <wd-message-box />
  </wd-config-provider>
</template>

<script lang="ts" setup>
import type { ConfigProviderThemeVars } from 'wot-design-uni'
import { useSysStore } from '@/store'
const themeVars: ConfigProviderThemeVars = {
  // colorTheme: 'red',
  // buttonPrimaryBgColor: '#07c160',
  // buttonPrimaryColor: '#07c160',
}
</script>

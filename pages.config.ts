/*
 * @Author: Czy
 * @Date: 2024-09-14 09:51:48
 * @FilePath: /museum-wechat/pages.config.ts
 *
 */
import { defineUniPages } from '@uni-helper/vite-plugin-uni-pages'

export default defineUniPages({
  globalStyle: {
    navigationStyle: 'default',
    navigationBarTitleText: 'unibest',
    navigationBarBackgroundColor: '#FFFFFF',
    navigationBarTextStyle: 'black',
    backgroundColor: '#FFFFFF',
  },
  easycom: {
    autoscan: true,
    custom: {
      // '^fg-(.*)': '@/components/fg-$1.vue',
      '^wd-(.*)': 'wot-design-uni/components/wd-$1/wd-$1.vue',
      '^(?!z-paging-refresh|z-paging-load-more)z-paging(.*)':
        'z-paging/components/z-paging$1/z-paging$1.vue',
    },
  },
  tabBar: {
    custom: true,
    color: '#999999',
    selectedColor: '#5BB4E8',
    backgroundColor: '#F8F8F8',
    borderStyle: 'black',
    height: '50px',
    fontSize: '10px',
    iconWidth: '24px',
    spacing: '3px',
    list: [
      // 注意tabbar路由需要使用 layout:tabbar 布局
      {
        pagePath: 'pages/index/index',
        text: '首页',
        icon: '/static/tabbar/home.png',
        selectIcon: '/static/tabbar/select-home.png',
        iconType: 'local',
      },
      // {
      //   pagePath: 'pages/about/about',
      //   text: '关于',
      //   icon: 'i-carbon-code',
      //   iconType: 'unocss',
      // },
      {
        pagePath: 'pages/my/index',
        text: '我的',
        icon: '/static/tabbar/my.png',
        selectIcon: '/static/tabbar/select-my.png',
        iconType: 'local',
      },
      // {
      //   pagePath: 'pages/my/index',
      //   text: '我的',
      //   icon: 'iconfont icon-my',
      //   iconType: 'iconfont',
      // },
    ],
  },
})

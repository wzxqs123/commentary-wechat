/* eslint-disable no-param-reassign */
import qs from 'qs'
import { useUserStore } from '@/store'
import { platform } from '@/utils/platform'

export type CustomRequestOptions = UniApp.RequestOptions & {
  query?: Record<string, any>
  /** 出错时是否隐藏错误提示 */
  hideErrorToast?: boolean
} & IUniUploadFileOptions // 添加uni.uploadFile参数类型

// 请求基准地址
// const baseUrl = import.meta.env.VITE_SERVER_BASEURL
const proxyMap = {
  main: import.meta.env.VITE_SERVER_BASEURL,
  idass: import.meta.env.VITE_IDASS_BASEURL,
  noApp: import.meta.env.VITE_NOAPPSERVER_BASEURL,
}
// 拦截器配置
const httpInterceptor = {
  // 拦截前触发
  invoke(options: CustomRequestOptions) {
    // 接口请求支持通过 query 参数配置 queryString
    if (options.query) {
      const queryStr = qs.stringify(options.query)
      if (options.url.includes('?')) {
        options.url += `&${queryStr}`
      } else {
        options.url += `?${queryStr}`
      }
    }
    // 非 http 开头需拼接地址
    if (!options.url.startsWith('http')) {
      // #ifdef H5
      // console.log(__VITE_APP_PROXY__)
      if (JSON.parse(__VITE_APP_PROXY__)) {
        // 啥都不需要做
      } else {
        // options.url = baseUrl + options.url
        Object.keys(proxyMap).forEach((key) => {
          if (options.url.startsWith(`/${key}`)) {
            options.url = proxyMap[key] + options.url
          }
        })
      }
      // #endif
      // 非H5正常拼接
      // #ifndef H5
      let foundMatch = false

      Object.keys(proxyMap).some((key) => {
        if (options.url.startsWith(`/${key}`)) {
          options.url = `${proxyMap[key]}${options.url.slice(1 + key.length)}`
          foundMatch = true
          return true // 停止遍历
        }
        return false // 继续遍历
      })
      if (options.url.startsWith(`/common/uaa`)) {
        console.log('过滤到', `${proxyMap.main}${options.url}`)

        options.url = `${proxyMap.main}${options.url}`
      } else if (options.url.startsWith(`/app/infra`)) {
        console.log(proxyMap.noApp, proxyMap.main)
        options.url = `${proxyMap.noApp}${options.url}`
      } else if (!foundMatch) {
        options.url = `${proxyMap.main}/mp${options.url}`
      }
      // /mp
      // #endif
      // TIPS: 如果需要对接多个后端服务，也可以在这里处理，拼接成所需要的地址
    }
    // 1. 请求超时
    options.timeout = 30000 // 10s
    // 2. （可选）添加小程序端请求头标识
    options.header = {
      platform, // 可选，与 uniapp 定义的平台一致，告诉后台来源
      ...options.header,
    }
    // 3. 添加 token 请求头标识
    const userStore = useUserStore()
    const { token } = (userStore?.userInfo as unknown as IUserInfo) || null
    // const { teamCode } = userStore.talentInfo as unknown as BaseInfoRes

    // console.log('请求', token)

    if (token) {
      options.header.Authorization = `Bearer ${token}`
    }
    // options.header['Team-Code'] = 'ORG_NODE_CODE_1826434296278147145'
    // options.header['hixtrip-version'] = '989'
    // if (teamCode) {
    //   options.header['Team-Code'] = teamCode
    // }
  },
}

export const requestInterceptor = {
  install() {
    // 拦截 request 请求
    uni.addInterceptor('request', httpInterceptor)
    // 拦截 uploadFile 文件上传
    uni.addInterceptor('uploadFile', httpInterceptor)
  },
}

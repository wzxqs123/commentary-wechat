<!--
 * @Author: Czy
 * @Date: 2024-08-14 10:52:36
 * @FilePath: /museum-wechat/src/pages/login/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '登录/注册',
    // navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="pt-40 text-center flex flex-col">
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/logo-icon.png"
      mode="aspectFit"
      class="mx-auto w-160rpx h-160rpx"
    />
    <image
      src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/logo-tit1.png"
      mode="aspectFit"
      class="mx-auto w-180rpx h-72rpx mt-[32rpx] mb-[16rpx]"
    />
    <text class="color-[#666666] text-[30rpx]">"博古通今，一键预订精彩"</text>
    <!-- <template> -->
    <!-- open-type="getPhoneNumber"
          @getphonenumber="getPhoneCode" -->
    <view class="relative mt-90rpx mb-4 !w-560rpx !h-100rpx mx-auto">
      <wd-button
        block
        custom-class="!h-100rpx !text-lg"
        open-type="getPhoneNumber"
        @getphonenumber="getPhoneCode"
        :disabled="disabledBtn"
      >
        手机号快捷登录
      </wd-button>
      <view
        class="!w-560rpx !h-100rpx absolute top-0 left-0 z-99"
        v-if="!agreeFlag"
        @click="phoneLogin"
      ></view>
    </view>

    <wd-checkbox v-model="agreeFlag" size="large">
      我已经阅读并同意
      <text class="color-blue" @click.stop="onPrivacy">《平台用户服务协议》</text>
    </wd-checkbox>
    <!-- </template> -->

    <wd-message-box selector="wd-message-box-slot">
      <text>
        请阅读并同意畅行平台的
        <text class="color-blue" @click="onPrivacy">《平台用户服务协议》</text>
      </text>
    </wd-message-box>
  </view>
  <wd-overlay :show="showLoading" @click="showLoading = false" class="!bg-red">
    <view class="flex h-100% items-center justify-center"><wd-loading size="50px" /></view>
  </wd-overlay>
</template>

<script lang="ts" setup>
import { useMessage, useToast } from 'wot-design-uni'
import { useUserStore } from '@/store'
import { GetAppUserInfo, GetAccessToken, DecryptPhoneNumber, IdaasLogin } from '@/service/user/user'
const showLoading = ref(false)
const message = useMessage('wd-message-box-slot')
const toast = useToast()
const agreeFlag = ref<boolean>(false)
const invitationCode = ref<string>('')
const loginData = ref({
  openId: '',
  isNew: false,
})

const disabledBtn = ref(true)
const { setUserInfo, updateBaseInfoData } = useUserStore()
const byPhoneLogin = async () => {
  const loginRes = await wx.login()
  console.log('loginRes', loginRes)
  const { code } = loginRes
  if (code) {
    const idaasLoginRes = await IdaasLogin({
      appid: import.meta.env.VITE_WX_APPID,
      platform: 'WECHAT',
      code,
    })
    console.log('idassn拿的', idaasLoginRes?.data)

    const { token: idaasToken, openId: idaasOpenId } = idaasLoginRes?.data || {}
    //  refresh('userInfo', { openId: idaasOpenId, idaasToken });
    //       setStorageSync(Constants.OPEN_ID, idaasOpenId); // 缓存openid 用于支付
    setUserInfo({ openid: idaasOpenId })

    if (idaasToken) {
      // 直接登录
      console.log('登录过')
      agreeFlag.value = true
      getAccessToken(idaasToken)
    } else {
      // 没注册过
      console.log('没登录过')
      disabledBtn.value = false
      loginData.value.openId = idaasOpenId
      // decryptPhoneNumber(idaasOpenId, iv, encryptedData)
    }
  }
}
const getPhoneCode = async (e) => {
  console.log('e', e)
  const { code, iv, encryptedData } = e
  if (code) {
    decryptPhoneNumber(loginData.value.openId, code)
  }
}

// 解密手机号并且获取内部服务token
const decryptPhoneNumber = async (openId: string, code: string) => {
  try {
    // console.log('zzzzzz', openId)
    showLoading.value = true
    const curOpenId = openId
    if (!curOpenId) {
      return
    }
    // setStorageSync(Constants.OPEN_ID, curOpenId)
    const res = await DecryptPhoneNumber({
      openId: curOpenId,
      code,
    })
    if (res?.data?.token) {
      getAccessToken(res?.data?.token)
    }
  } catch (error) {
    toast.show({
      position: 'bottom',
      msg: '登录失败，请重试',
    })
    showLoading.value = false
    // triggerNum.current--
    // fullLogin()
  }
}
const noCode = ref(true)
// 获取内部服务token并更新用户信息
const getAccessToken = (idaasToken) => {
  console.log('进来')

  GetAccessToken(idaasToken)
    .then(async (res) => {
      console.log('res', res)

      if (res?.data) {
        setUserInfo({ token: res?.data }) // 拿到token 存本地
        // 首次注册需要初始化
        await updateBaseInfoData() // 获取用户基本信息 存本地

        // noCode.value = !useUserStore()?.talentInfo?.parentInvitationCode

        GetAppUserInfo()
          .then((res) => {
            setUserInfo(res?.data) // 拿到个人信息 存本地
            console.log('res?.datares?.data', res?.data)
            showLoading.value = false
            toast.show({
              msg: '登录成功，即将跳转',
              opened: () => {
                // setTimeout(() => {
                uni.reLaunch({ url: '/pages/index/index' })
                // }, 00)
              },
            })
          })
          .catch(() => (showLoading.value = false))
        // setStorageSync(Constants.APP_TOKEN, res?.data)
        // fetchUserInfo()
      } else {
        showLoading.value = false
      }
    })
    .catch(() => {
      showLoading.value = false
    })
}

const phoneLogin = () => {
  if (!agreeFlag.value) {
    message
      .confirm({
        title: '平台服务协议',
      })
      .then(() => {
        agreeFlag.value = true
      })
      .catch(() => {
        agreeFlag.value = false
        toast.show({
          position: 'bottom',
          msg: '请阅读并勾选平台服务协议',
        })
      })
  } else {
    // loginPending.value = false
  }
}

const onPrivacy = () => {
  // console.log('点击')
  uni.navigateTo({
    url: '/pages-sub/user-agreement/index',
  })
}
onMounted(() => {
  byPhoneLogin()
})
</script>

<style lang="scss" scoped>
//
:deep(.wd-overlay) {
  // background-color: #fff !important;
}
</style>

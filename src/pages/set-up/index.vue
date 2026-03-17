<!--
 * @Author: Czy
 * @Date: 2024-09-19 18:29:18
 * @FilePath: /museum-wechat/src/pages/set-up/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '设置',
  },
}
</route>

<template>
  <view class="bg-gray-100 h-screen w-full box-border">
    <view class="px-[30rpx] mt-[30rpx]">
      <view class="bg-white box-border rounded-[20rpx] w-full">
        <wd-cell-group border class="mt-[20rpx]">
          <wd-cell
            title="昵称"
            :value="userInfo?.nickname"
            is-link
            @click="() => (nickNamePopup = true)"
          ></wd-cell>
          <wd-cell title="隐私协议" is-link to="/pages-sub/privacy-agreement/index"></wd-cell>
          <wd-cell title="用户服务协议" is-link to="/pages-sub/user-agreement/index"></wd-cell>
        </wd-cell-group>
      </view>
    </view>

    <view class="fixed bottom-10 w-full text-center">
      <wd-button
        type="info"
        size="large"
        block
        custom-class="!h-90rpx !w-[500rpx] !bg-[#5BACE8] !bg-opacity-10 !color-[#5BB4E8]"
        @click="onLogout"
      >
        退出登录
      </wd-button>
    </view>

    <wd-action-sheet
      v-model="nickNamePopup"
      title="修改昵称"
      @close="() => (nickNamePopup = false)"
    >
      <view class="flex flex-col pb-[150rpx] flex-items-center">
        <wd-form ref="formRef" :model="form">
          <wd-cell-group border>
            <wd-input
              label-width="100px"
              prop="nickName"
              v-model="form.nickName"
              placeholder="请输入昵称"
              no-border
              :rules="[{ required: true, validator: validatorNickName, message: '请输入正确昵称' }]"
            />
          </wd-cell-group>
        </wd-form>
        <text class="font-size-[12px] mt-[10rpx]">"请设置您的昵称(2-16字符)，让交流更有趣!"</text>
        <view class="mt-[40rpx]">
          <wd-button
            type="info"
            custom-class="!h-80rpx !w-[200rpx] mr-[40rpx]"
            @click="() => (nickNamePopup = false)"
          >
            取消
          </wd-button>
          <wd-button custom-class="!h-80rpx !w-[200rpx] !bg-[#5BB4E8]" @click="nickNameChange">
            确定
          </wd-button>
        </view>
      </view>
    </wd-action-sheet>
  </view>
</template>

<script lang="ts" setup>
import { useMessage, useToast } from 'wot-design-uni'
import { useUserStore } from '@/store'
import { GetAppUserInfo, updateUserInfo } from '@/service/user/user'
import { UserInfoType } from '@/service/user/user.d'
const nickNamePopup = ref<boolean>(false) // 昵称设置
const form = ref<Record<string, any>>({ nickName: '' })
const userInfo = ref<UserInfoType | Record<string, any>>({})
const toast = useToast()
const message = useMessage()
const formRef = ref()
const regex = /^.{2,16}$/

const validatorNickName = (val) => {
  return regex.test(val)
}

const nickNameChange = () => {
  formRef.value
    .validate()
    .then(({ valid }) => {
      if (valid) {
        updateUserInfo({
          nickName: form.value?.nickName || '',
        }).then((res) => {
          toast.success('修改昵称成功')
          nickNamePopup.value = false
          getUserInfoData()
        })
      }
    })
    .catch((err) => {
      console.log('校验失败', err)
    })
}

const getUserInfoData = () => {
  GetAppUserInfo().then((res) => {
    userInfo.value = res.data || {}
    form.value.nickName = res.data?.nickname || ''
  })
}

onShow(() => {
  getUserInfoData()
})

const { logout } = useUserStore()

const popRef = ref(null)
// 退出登录
const onLogout = () => {
  message
    .confirm({
      msg: '',
      title: '确定退出账号？',
    })
    .then(() => {
      logout()
    })
  // console.log('ZWWWASDASDW./买了;吗')
  // alert(1)
  // popRef.value?.showPopup()
}
onMounted(() => {
  console.log('xxxx')
  // 拨打电话
  //   uni.makePhoneCall({
  //   phoneNumber: '10086',
  // })
})
</script>

<style lang="scss" scoped>
::v-deep .wd-action-sheet {
  margin: 0px !important;
}
::v-deep .wd-popup {
  padding-bottom: 0 !important;
}
::v-deep .wd-input__inner {
  width: 600rpx !important;
  height: 40px !important;
  padding-left: 10px !important;
  border: 1px solid #d7d7d7 !important;
  border-radius: 50px !important;
}
</style>

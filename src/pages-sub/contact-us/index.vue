<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '畅行天下',
  },
}
</route>

<template>
  <view class="w-full h-[100vh] consultant-bac">
    <view class="consultant-qrcode-wrap">
      <image
        :show-menu-by-longpress="true"
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/consultant-qrcode.png"
        mode="scaleToFill"
        class="consultant-qrcode"
      />
    </view>
  </view>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.consultant-bac {
  background-color: #5bb4e8;
  background-image: url('https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/consultant-bac.png');
  background-repeat: no-repeat;
  background-position: center;
  background-size: 750rpx 1430rpx;
}
.consultant-qrcode-wrap {
  position: relative;
  top: 586rpx;
  left: 0;
  width: 100vw;
  text-align: center;
  .consultant-qrcode {
    width: 384rpx;
    height: 384rpx;
  }
}
</style>

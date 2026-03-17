<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: ' ',
  },
}
</route>

<template>
  <web-view :src="query.webUrl" v-if="query.webUrl"></web-view>
  <view class="mt-2" v-else>暂无内容</view>
</template>

<script lang="ts" setup>
//
const query = withDefaults(
  defineProps<{
    webUrl?: string
  }>(),
  {},
)
</script>

<style lang="scss" scoped>
//
</style>

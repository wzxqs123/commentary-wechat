<template>
  <view
    class="bg-[rgba(255,255,255,0.8)] w-full absolute top-0 left-0 px-[40rpx] py-[14rpx] box-border"
  >
    <view class="flex items-center overflow-x-auto no-scrollbar">
      <view
        class="flex flex-col justify-between items-center shrink-0 grow-0"
        v-for="(item, index) in query.data"
        @click="handleClick(item.type, item.markers)"
        :key="item.type"
        :style="{ marginRight: index === query.data.length - 1 ? '0' : '60rpx' }"
      >
        <image
          :src="
            item.icon ||
            'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scenic.png'
          "
          class="w-[36rpx] h-[36rpx] mb-4rpx"
        />
        <text class="text-[20rpx]" :style="{ color: currentType === item.type ? '#333' : '#999' }">
          {{ item.name }}
        </text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { getRoute } from '@/service/voice-scenic'
import { ref } from 'vue'

const query = defineProps<{
  data: Record<string, any>[]
  id: string
}>()

const emit = defineEmits<{
  (e: 'changeMarker', value: any, type: string): void
  (e: 'changeRoute', value: any, markers: any): void
}>()

const currentType = ref('default')

const handleClick = (type, markers) => {
  currentType.value = type
  if (type === 'route') {
    getRoute(query.id).then((res) => {
      const points = []
      const markers = []
      let count = 0
      res.rows?.[0]?.points?.forEach((item, index) => {
        points.push({
          longitude: item.lon,
          latitude: item.lat,
        })
        if (item.flag === '1') {
          count += 1
          markers.push({
            id: Number(index),
            latitude: item.lat,
            longitude: item.lon,
            iconPath:
              'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/marker-Icon.png',
            width: 1,
            height: 1,
            type: 'line-poi',
            title: count,
            customCallout: {
              anchorY: 10,
              anchorX: 0,
              display: 'ALWAYS',
            },
          })
        }
      })
      const polyline = [
        {
          points,
          color: '#ffffff',
          dottedLine: true,
          width: 2,
          level: 'abovelabels',
        },
        {
          points,
          color: '#ff6969',
          width: 8,
        },
        {
          points,
          color: '#ffffff',
          dottedLine: true,
          width: 2,
          level: 'abovelabels',
        },
      ]
      emit('changeRoute', polyline, markers)
    })
  } else {
    emit('changeMarker', markers, type)
  }
}
</script>
<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

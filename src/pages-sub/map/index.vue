<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
  },
}
</route>

<template>
  <view>
    <map
      :markers="markers"
      id="map"
      :latitude="latitude"
      :longitude="longitude"
      :scale="scale"
      :ground-overlays="groundOverlays"
      @markertap="onMarkerTap"
      style="width: 100vw; height: 80vh"
      @callouttap="callouttap"
      :polyline="polyline"
      v-if="showMap"
    >
      <cover-view slot="callout">
        <cover-view :key="marker.id" v-for="(marker, idx) in markers">
          <cover-view
            :marker-id="marker.id"
            class="w-[40rpx] h-[40rpx] bg-[#ff6969] text-[#fff] rounded-full leading-[40rpx] text-center text-[20rpx]"
            v-if="marker.type === 'line-poi'"
          >
            {{ marker.title }}
          </cover-view>
          <cover-view
            v-else-if="marker.id == selectedMarkerId"
            :marker-id="marker.id"
            class="max-w-[600rpx] bg-[#fff] rounded-[20rpx] px-[10rpx] py-[10rpx] flex items-center"
          >
            <cover-image
              :src="selectedMarker?.thumbnail"
              class="w-[120rpx] h-[120rpx] shrink-0 grow-0 rounded-[20rpx]"
            ></cover-image>
            <cover-view
              class="text-[26rpx] mx-2 mb-2 mt-2 color-[#333333] flex-auto flex flex-col justify-between h-[104rpx]"
            >
              <cover-view class="flex items-center">
                {{ `${idx + 1}.` }}{{ selectedMarker?.name || '-' }}
                <!-- <cover-image
                  flex-col
                  justify-between
                  src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/right.png"
                  class="ml-2 w-[32rpx] h-[32rpx] z-9999"
                /> -->
              </cover-view>
              <cover-view class="text-[#999999] text-[20rpx]">
                {{ getFormateTime(selectedMarker?.voiceSeconds) }}
              </cover-view>
            </cover-view>
          </cover-view>
        </cover-view>
      </cover-view>
    </map>

    <!-- 简介 -->
    <brief :scenicDetails="scenicDetails"></brief>
    <Controls
      :data="poiList"
      @changeMarker="handleChangeMarker"
      @changeRoute="handleChangeRoute"
      :id="query.id"
    ></Controls>
    <!-- 自动播放 -->
    <view
      class="absolute bottom-[750rpx] left-[32rpx] flex flex-col items-center justify-center w-[88rpx] h-[88rpx] bg-white rounded-[12rpx]"
    >
      <wd-switch v-model="autoChecked" size="30rpx" :before-change="beforeChange" />

      <text class="text-[20rpx] color-[#666666] mt-[4rpx]">自动</text>
    </view>

    <!-- 定位图标 -->
    <view
      class="absolute bottom-[640rpx] left-[32rpx] flex flex-col items-center justify-center w-[88rpx] h-[88rpx] bg-white rounded-[12rpx]"
      @click="getCurrentPosition"
    >
      <image
        src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/accurate-position.png"
        class="w-[36rpx] h-[36rpx]"
        mode="aspectFit"
      ></image>
    </view>

    <!-- 播放悬浮按钮 -->
    <view
      class="absolute bottom-[522rpx] right-[32rpx] flex items-center justify-between box-border px-[20rpx] w-[148rpx] h-[92rpx] bg-white rounded-full"
      :style="{ width: isAutoplayOpen ? '686rpx' : '' }"
    >
      <view class="flex items-center">
        <view class="w-[56rpx] h-[56rpx] rounded-full relative flex items-center justify-center">
          <view
            class="w-[56rpx] h-[56rpx] rounded-full relative flex items-center justify-center bg-[#000000] opacity-50"
            :class="useAudioStore().isPlaying && useAudioStore().isNowPlayingScenic ? 'spin' : ''"
          >
            <image
              :src="
                useAudioStore().isNowPlayingScenic
                  ? useAudioStore().nowPlayObj.thumbnail
                  : useAudioStore().currentPlayObj?.thumbnail
              "
              class="w-[48rpx] h-[48rpx] opacity-70 rounded-full"
              mode="aspectFill"
              v-if="
                useAudioStore().isNowPlayingScenic
                  ? useAudioStore().nowPlayObj?.thumbnail
                  : useAudioStore().currentPlayObj?.thumbnail
              "
            />
            <view
              v-else
              class="w-[48rpx] bg-[#000000,0.5] h-[48rpx] opacity-70 rounded-full"
            ></view>
          </view>

          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/pause.png"
            class="w-[36rpx] h-[36rpx] absolute top-[10rpx] left-[14rpx]"
            mode="aspectFit"
            @click="tapPlay"
            v-if="!(useAudioStore().isPlaying && useAudioStore().isNowPlayingScenic)"
          ></image>
          <image
            src="https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/play.png"
            class="w-[36rpx] h-[36rpx] absolute top-[10rpx] left-[14rpx]"
            mode="aspectFit"
            @click="tapPlay"
            v-else
          ></image>
        </view>
        <text
          class="text-[30rpx] ml-2 ellipsis w-[260rpx]"
          v-show="isAutoplayOpen"
          @click="goAudio"
        >
          {{
            useAudioStore().isNowPlayingScenic
              ? useAudioStore().nowPlayObj?.name
              : useAudioStore().currentPlayObj?.name
          }}
        </text>
      </view>
      <view class="flex items-center">
        <template v-if="isAutoplayOpen">
          <view
            class="px-[24rpx] bg-[#F7F7F7] font-500 color-[#999] rounded-full py-[4rpx] text-[26rpx]"
            @click="goNowPlaying"
          >
            讲解词
          </view>
          <view
            class="px-[24rpx] mx-2 bg-[#F7F7F7] font-500 color-[#999] rounded-full py-[4rpx] text-[26rpx]"
            @click="openSpeedPop"
          >
            {{ speed }}X
          </view>
        </template>

        <image
          :src="
            isAutoplayOpen
              ? `https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/right.png`
              : `https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/left.png`
          "
          mode="scaleToFill"
          class="w-[32rpx] h-[32rpx] ml-[20rpx]"
          @click="isAutoplayOpen = !isAutoplayOpen"
        />
      </view>
    </view>

    <!-- 底部功能区域 -->

    <Audiolistpopup2
      ref="audioPopup"
      @changeVoiceSrc="changeVoiceSrc"
      @goVoice="goPlayingAudio"
    ></Audiolistpopup2>

    <wd-popup
      v-model="speedPop"
      position="bottom"
      custom-style="height: 320rpx;border-radius: 40rpx 40rpx 0rpx 0rpx;"
    >
      <view class="w-full flex flex-col justify-center px-20rpx py-20rpx box-border">
        <view class="mx-auto text-[32rpx] mb-7 mt-3">倍速选择</view>

        <wd-radio-group
          custom-class="customRadio"
          v-model="speed"
          shape="button"
          @change="changeSpeed"
        >
          <wd-radio :value="0.5">0.5</wd-radio>
          <wd-radio :value="0.75">0.75</wd-radio>
          <wd-radio :value="1">1</wd-radio>
          <wd-radio :value="1.25">1.25</wd-radio>
          <wd-radio :value="1.5">1.5</wd-radio>
          <wd-radio :value="2">2</wd-radio>
        </wd-radio-group>
      </view>
    </wd-popup>
  </view>
</template>

<script lang="ts" setup>
import { getDistance } from '@/utils/common'
import { ref, onMounted } from 'vue'
import { ScenicDetailRes } from '@/service/voice-scenic/index.d'
import {
  ValidRange,
  getScenicDetail,
  getSubScenicDetail,
  getPoi,
} from '@/service/voice-scenic/index'
import Big from 'big.js'
import brief from './components/brief.vue'
import { navigateTo } from '@/utils/navigateTo'
import Controls from './components/controls.vue'
import Audiolistpopup2 from '@/components/audio-list-popup2/audio-list-popup2.vue'
import { useAudioStore } from '@/store'
import dayjs from 'dayjs'
import duration from 'dayjs/plugin/duration'
import { useMessage } from 'wot-design-uni'
dayjs.extend(duration)
const message = useMessage()

const query = defineProps<{
  id: string
}>()

const poiList = ref([])
const latitude = ref(0)
const longitude = ref(0)
const scale = ref(16)
const markers = ref([])
const polyline = ref([])
const selectedMarkerId = ref('')
const showMap = ref(false)
const isScenicMarker = ref(true)
const groundOverlays = ref([
  {
    id: 'custom-layer',
    src: '//hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/marker-Icon.png',
    bounds: {
      southwest: {
        latitude: 39.8,
        longitude: 116.3,
      },
      northeast: {
        latitude: 40.0,
        longitude: 116.5,
      },
    },
    opacity: 0.8,
  },
])

// 秒转换为00:00
const getFormateTime = (time) => {
  const ms = time * 1000 // 1485000毫秒
  // 使用 dayjs 创建一个时间对象
  const duration = dayjs.duration(ms, 'milliseconds')
  const formatTime = duration.format('mm:ss')
  return formatTime
}

const selectedMarker = ref()
const onMarkerTap = (event) => {
  if (!isScenicMarker.value) {
    return
  }

  const { markerId } = event.detail

  selectedMarkerId.value = ''

  const marker = markers.value.find((m) => m.id === markerId)
  if (marker) {
    selectedMarker.value = marker

    myAmapFun.value.moveToLocation({
      latitude: marker.latitude,
      longitude: marker.longitude,
      complete: () => {
        getSubScenicDetail({ id: markerId }).then((res: any) => {
          if (res.code === 666) {
            return uni.showToast({
              title: res.msg,
              duration: 1000,
              icon: 'none',
            })
          }
          selectedMarker.value = res.data
          selectedMarkerId.value = res.data.id
          if (!isIOS) {
            markers.value = markers.value.map((item) => {
              if (item.id === Number(markerId)) {
                return {
                  ...item,
                  zIndex: 99,
                  customCallout: {
                    ...item.customCallout,
                    display: 'ALWAYS',
                  },
                }
              }
              return {
                ...item,
                zIndex: 0,
                customCallout: {
                  ...item.customCallout,
                  display: 'BYCLICK',
                },
              }
            })
          }

          nextTick(() => {
            useAudioStore().nowPlayObj = res.data
            if (!useAudioStore().isNowPlayingScenic) {
              useAudioStore().isNowPlayingScenic = true
              useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
            }
            useAudioStore().createAudioManager()
          })
        })
      },
    })
  }
}

const validLocation = (): Promise<{ status: boolean; latitude: number; longitude: number }> => {
  return new Promise((resolve, reject) => {
    uni.getFuzzyLocation({
      type: 'wgs84', // 返回可以用于uni.openLocation的经纬度，默认为wgs84的gps坐标
      success: (res) => {
        ValidRange({
          id: scenicDetails.value.id,
          latitude: res.latitude,
          longitude: res.longitude,
        }).then((ValidRangeRes) => {
          if (!ValidRangeRes.data) {
            uni.showToast({
              title: '您不在该景区内',
              duration: 1000,
              icon: 'none',
            })
            resolve({
              status: false,
              latitude: res.latitude,
              longitude: res.longitude,
            })
          } else {
            resolve({
              status: true,
              latitude: res.latitude,
              longitude: res.longitude,
            })
          }
        })
      },
      fail: (err) => {
        uni.showToast({
          title: '获取位置失败',
          duration: 1000,
          icon: 'none',
        })
        reject('获取位置失败')
      },
    })
  })
}

const myAmapFun = ref()
const isFirstLoad = ref(false)
onMounted(() => {
  scenicInfo()
})
onLoad(() => {
  createdMarkers()
  isFirstLoad.value = true
})
onShow(() => {
  if (isFirstLoad.value) {
    isFirstLoad.value = false
    return
  }
  if (!isFirstLoad.value && useAudioStore().isNowPlayingScenic) {
    // 非首次加载页面，且是当前播放的景点
    const currentAudio = useAudioStore().nowPlayObj
    if (currentAudio && currentAudio.id) {
      myAmapFun.value.moveToLocation({
        latitude: currentAudio.latitude,
        longitude: currentAudio.longitude,
      })
    }
  }
})
const centerObj = ref({
  latCenter: null,
  lonCenter: null,
})
const initMap = async () => {
  // 绘制图片地图
  scenicDetails.value?.sliceImageList.forEach((item, idx) => {
    myAmapFun.value.addGroundOverlay({
      id: idx,
      src: item.mapImgUrl,
      bounds: {
        southwest: {
          // 西南角
          latitude: item.mapLeftBottomLat,
          longitude: item.mapLeftBottomLng,
        },
        northeast: {
          // 东北角
          latitude: item.mapRightTopLat,
          longitude: item.mapRightTopLng,
        },
      },
      success(res) {
        console.log('wp', res)
      },
      fail(err) {
        console.log('wperr', err)
      },
    })
  })
  setTimeout(() => {
    myAmapFun.value.getRegion({
      success(getRegionRes) {
        const { northeast, southwest } = getRegionRes // 获取视野的东北角和西南角
        const { mapRightTopLat, mapRightTopLng, mapLeftBottomLat, mapLeftBottomLng } =
          scenicDetails.value // 获取图片的边界坐标

        // 构建显示区域的边界坐标
        let showBounds = {
          rightTopLat: mapRightTopLat, // 东北角纬度
          rightTopLng: mapRightTopLng, // 东北角经度
          leftBottomLat: mapLeftBottomLat, // 西南角纬度
          leftBottomLng: mapLeftBottomLng, // 西南角经度
        }

        // 检查视野是否超出显示区域
        const isOutOfBound =
          northeast.latitude > mapRightTopLat ||
          northeast.longitude > mapRightTopLng ||
          southwest.latitude < mapLeftBottomLat ||
          southwest.longitude < mapLeftBottomLng

        if (isOutOfBound) {
          showBounds.rightTopLat = mapRightTopLat - (mapRightTopLat - mapLeftBottomLat) / 3
          showBounds.rightTopLng = mapRightTopLng - (mapRightTopLng - mapLeftBottomLng) / 3
          showBounds.leftBottomLat = mapLeftBottomLat + (mapRightTopLat - mapLeftBottomLat) / 3
          showBounds.leftBottomLng = mapLeftBottomLng + (mapRightTopLng - mapLeftBottomLng) / 3
          myAmapFun.value.includePoints({
            points: [
              {
                // 西南角
                latitude: showBounds.leftBottomLat,
                longitude: showBounds.leftBottomLng,
              },
              {
                // 东北角
                latitude: showBounds.rightTopLat,
                longitude: showBounds.rightTopLng,
              },
            ],
            success() {},
            fail(err) {
              console.log('includePoints', err)
            },
          })
        }
      },
    })
  }, 100)

  let currentMarkers = []
  // 渲染marker标签点
  scenicDetails.value.subList.forEach((marker) => {
    currentMarkers.push({
      id: Number(marker.id),
      latitude: marker.latitude,
      longitude: marker.longitude,

      iconPath:
        'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/marker-Icon.png',
      width: 28,
      height: 34,
      joinCluster: true,
      label: {
        content: marker.name,
        borderRadius: 8,
        bgColor: '#fff',
        padding: 4,
      },
      customCallout: {
        anchorY: 0,
        anchorX: 0,
        display: 'ALWAYS',
      },
    })
  })

  markers.value = currentMarkers

  myAmapFun.value.addMarkers({
    markers: currentMarkers,
    clear: false,
  })

  // poiList
  poiList.value.push({
    type: 'default',
    name: '景点',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/scenic-active.png',
    markers: currentMarkers,
  })
  poiList.value.push({
    type: 'route',
    name: '路线',
    icon: 'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/route.png',
  })
  // 获取兴趣列表信息和子景点组成兴趣列表
  const poiRes = await getPoi(query.id)
  poiRes.rows.forEach((item) => {
    const obj = {
      type: item.poiTypeDTO.type,
      name: item.poiTypeDTO.typeDesc,
      icon: item.list[0]?.thumbnail,
      markers: item.list.map((cur) => ({
        id: Number(cur.id),
        latitude: cur.latitude,
        longitude: cur.longitude,
        iconPath: cur.thumbnail,
        width: 28,
        height: 28,
        joinCluster: true,
        label: {
          content: cur.name,
          borderRadius: 8,
          bgColor: '#fff',
          padding: 4,
        },
        // title: cur.name,
      })),
    }
    poiList.value.push(obj)
  })
}

const createdMarkers = () => {
  myAmapFun.value = wx.createMapContext('map')
  // 点聚合
  myAmapFun.value.initMarkerCluster({
    enableDefaultStyle: false, // 不使用默认样式
    zoomOnClick: true, // 点击聚合点时缩放地图
    gridSize: 80, // 网格大小
    complete: (res) => {
      console.log('initMarkerCluster', res)
    },
  })

  // 放或拖动导致新的聚合簇产生时触发，仅返回新创建的聚合簇信息。
  myAmapFun.value.on('markerClusterCreate', (res) => {
    const clusters = res.clusters
    const markers = clusters.map((cluster) => {
      const { center, clusterId, markerIds } = cluster
      let iconPath =
        'https://hx-mp-res.obs.cn-southwest-2.myhuaweicloud.com/museum-wechat/marker-Icon.png'
      return {
        ...center,
        clusterId, // 必须
        iconPath: iconPath,
        alpha: 0,
        width: 1,
        height: 1,
        label: {
          content: markerIds.length + '',
          fontSize: 12,
          color: '#ff9702',
          width: 28,
          height: 28,
          lineHeight: 28,
          borderWidth: 3,
          borderColor: '#ff6969',
          bgColor: '#ffffff',
          borderRadius: 14,
          textAlign: 'center',
          anchorY: -14,
        },
      }
    })

    myAmapFun.value.addMarkers({
      markers,
      clear: false,
    })
  })
}

const handleChangeRoute = (line, markersItem) => {
  isScenicMarker.value = false
  myAmapFun.value.moveToLocation({
    latitude: line[0].points[0].latitude,
    longitude: line[0].points[0].longitude,
    complete: () => {
      polyline.value = line
      setTimeout(() => {
        markers.value = markersItem
      }, 500)
    },
  })
}
const handleChangeMarker = (item, type) => {
  if (type === 'default') {
    isScenicMarker.value = true
  } else {
    isScenicMarker.value = false
  }
  polyline.value = []
  markers.value = item
  myAmapFun.value.addMarkers({
    markers: item,
    clear: true,
  })
  nextTick(() => {
    myAmapFun.value.moveToLocation({
      latitude: item[0].latitude,
      longitude: item[0].longitude,
    })
  })
}
const timer = ref(null)
const getDistanceFun = () => {
  const index = useAudioStore().voiceSubList.findIndex(
    (item) => item.id === useAudioStore().nowPlayObj.id,
  )
  timer.value && clearTimeout(timer.value)
  timer.value = null
  if (index !== -1) {
    timer.value = setTimeout(() => {
      validLocation().then((res) => {
        if (res.status) {
          const list = useAudioStore().voiceSubList.slice(1)
          const distanceArr = list.map((item) => {
            return getDistance(res.latitude, res.longitude, item.latitude, item.longitude)
          })
          const minDistance = Math.min(...distanceArr)
          const minIndex = distanceArr.indexOf(minDistance)
          const currentData = list[minIndex]
          if (minDistance <= 20) {
            if (useAudioStore().nowPlayId !== currentData.id) {
              // 同一个景点不重复弹窗
              message
                .confirm({
                  msg: '触发了新的讲解点语音，是否播放?',
                  title: '提示',
                })
                .then(() => {
                  getSubScenicDetail({ id: currentData.id }).then((res) => {
                    useAudioStore().nowPlayObj = res.data
                    useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
                    useAudioStore().isNowPlayingScenic = true
                    useAudioStore().createAudioManager()
                  })
                })
            } else {
              getSubScenicDetail({ id: currentData.id }).then((res) => {
                useAudioStore().nowPlayObj = res.data
                useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
                useAudioStore().isNowPlayingScenic = true
                useAudioStore().createAudioManager()
              })
            }
          }
        }
      })
    }, 8000)
  }
}

const scenicDetails = ref<Partial<ScenicDetailRes>>({}) // 景点详情

// 获取景点详情
const scenicInfo = () => {
  getScenicDetail({
    scenicId: query.id,
  }).then(async (res) => {
    if (res.code === 666) {
      return uni.showToast({
        title: res.msg,
        duration: 1000,
        icon: 'none',
      })
    }
    uni.setNavigationBarTitle({
      title: res.data?.name,
    })

    scenicDetails.value = res.data

    const { id, voiceFileUrl, thumbnail, subList, voiceSeconds, introVoiceText } =
      scenicDetails.value

    const obj = {
      name: '简介',
      isParent: true,
      id,
      voiceSeconds,
      thumbnail,
      introVoiceText,
      voiceFileUrl,
    }

    const voiceList = [obj, ...subList]

    centerObj.value = calculateCenter(
      scenicDetails.value.mapLeftBottomLat,
      scenicDetails.value.mapLeftBottomLng,
      scenicDetails.value.mapRightTopLat,
      scenicDetails.value.mapRightTopLng,
    )

    // 存储当前页面的数据
    useAudioStore().currentPlayObj = obj
    useAudioStore().currentVoiceSubList = voiceList

    if (useAudioStore().nowPlayObj.id) {
      // 有播放过数据
      const index = voiceList.findIndex((item) => item.id === useAudioStore().nowPlayObj.id)
      if (index !== -1) {
        // 播放的是当前景点，移动到子景点位置
        useAudioStore().isNowPlayingScenic = true
        myAmapFun.value.moveToLocation({
          latitude: useAudioStore().nowPlayObj.latitude,
          longitude: useAudioStore().nowPlayObj.longitude,
        })
      } else {
        // 播放的不是当前景点，定位到景点中央
        useAudioStore().isNowPlayingScenic = false
        setLatLog(
          Number(centerObj.value.latCenter.toFixed(5)),
          Number(centerObj.value.lonCenter.toFixed(5)),
        )
      }
    } else {
      // 首次打开景点详情，定位到景点中央,并保存到播放数据
      useAudioStore().nowPlayObj = obj
      useAudioStore().nowPlayId = id
      useAudioStore().voiceSubList = voiceList
      useAudioStore().isNowPlayingScenic = true
      setLatLog(
        Number(centerObj.value.latCenter.toFixed(5)),
        Number(centerObj.value.lonCenter.toFixed(5)),
      )
    }

    showMap.value = true
    initMap()
    // 判断是否在景区内
    const validRes = await validLocation()
    autoChecked.value = validRes.status
    if (autoChecked.value) {
      getDistanceFun()
    }
  })
}
const setLatLog = (lat: number, long: number) => {
  latitude.value = lat
  longitude.value = long
}

function calculateCenter(lat1, lon1, lat2, lon2) {
  // 使用big.js来处理精度问题
  const latCenter = Big(lat1).plus(Big(lat2)).div(2).toNumber()
  let lonCenter = Big(lon1).plus(Big(lon2)).div(2).toNumber()

  // 处理经度跨越国际日期变更线的情况
  if (lon1 < 0 && lon2 >= 0 && lon2 - lon1 > 180) {
    lonCenter = (lon1 + lon2 + 360) / 2
  } else if (lon2 < 0 && lon1 >= 0 && lon1 - lon2 > 180) {
    lonCenter = (lon1 + lon2 - 360) / 2
  }

  return { latCenter, lonCenter }
}

// 子列表切换音频
const changeVoiceSrc = (voiceItem: Partial<ScenicDetailRes>) => {
  myAmapFun.value.moveToLocation({
    latitude: voiceItem.latitude,
    longitude: voiceItem.longitude,
  })

  useAudioStore().nowPlayObj = voiceItem
  useAudioStore().isNowPlayingScenic = true
  useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
  useAudioStore().createAudioManager()
}

const isAutoplayOpen = ref(false)
const tapPlay = () => {
  if (!useAudioStore().isNowPlayingScenic) {
    useAudioStore().isNowPlayingScenic = true
    useAudioStore().nowPlayObj = useAudioStore().currentPlayObj
    useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
  }
  useAudioStore().createAudioManager()
}
const speed = computed(() => {
  return useAudioStore().speed
})

// 点击了信息窗口
const callouttap = () => {
  if (!isScenicMarker.value) {
    return
  }
  navigateTo('/pages-sub/now-playing/index')
}

const goPlayingAudio = async (voiceItem: Partial<ScenicDetailRes>) => {
  myAmapFun.value.moveToLocation({
    latitude: voiceItem.latitude,
    longitude: voiceItem.longitude,
    complete: () => {
      if (!useAudioStore().isNowPlayingScenic) {
        useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
        useAudioStore().isNowPlayingScenic = true
      }

      if (voiceItem.id !== useAudioStore().nowPlayId) {
        useAudioStore().nowPlayObj = voiceItem
        useAudioStore().createAudioManager()
      }

      if (!useAudioStore().bgAudioManager) {
        useAudioStore().createAudioManager()
      }

      navigateTo('/pages-sub/now-playing/index')
    },
  })
}
const goAudio = async () => {
  if (useAudioStore().currentPlayObj.id !== useAudioStore().nowPlayObj.id) {
    useAudioStore().isNowPlayingScenic = true
    useAudioStore().nowPlayObj = useAudioStore().currentPlayObj
    useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
    useAudioStore().createAudioManager()
  }
  if (!useAudioStore().bgAudioManager) {
    useAudioStore().createAudioManager()
  }
  navigateTo('/pages-sub/now-playing/index')
}
const goNowPlaying = () => {
  if (useAudioStore().currentPlayObj.id !== useAudioStore().nowPlayObj.id) {
    useAudioStore().isNowPlayingScenic = true
    useAudioStore().nowPlayObj = useAudioStore().currentPlayObj
    useAudioStore().voiceSubList = useAudioStore().currentVoiceSubList
    useAudioStore().createAudioManager()
  }
  if (!useAudioStore().bgAudioManager) {
    useAudioStore().createAudioManager()
  }
  navigateTo('/pages-sub/now-playing/index', {
    name: 'words',
  })
}
const openSpeedPop = () => {
  speedPop.value = true
}
const autoChecked = ref(false)
const beforeChange = ({ value, resolve }) => {
  if (value) {
    validLocation().then((res) => {
      resolve(res.status)
      if (res.status) {
        getDistanceFun()
      }
    })
  } else {
    resolve(true)
  }
}

const getCurrentPosition = async () => {
  const validRes = await validLocation()
  if (validRes.status) {
    longitude.value = validRes.longitude
    latitude.value = validRes.latitude
  }
}

const speedPop = ref(false)

const isIOS = uni.getDeviceInfo().platform === 'ios' // 判断是否是IOS

const changeSpeed = (params) => {
  speedPop.value = false
  useAudioStore().changeSpeed(params.value)
}
</script>

<style scoped lang="scss">
.info-window {
  position: absolute;
  top: 100px;
  left: 100px;
  z-index: 9999;
  padding: 10px;
  background-color: white;
  border: 1px solid #ccc;
  border-radius: 5px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}
.info-image {
  width: 100px;
  height: 100px;
}

.info-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px;
}

.info-text {
  margin-bottom: 10px;
}

.info-button {
  padding: 5px 10px;
  color: white;
  background-color: #007aff;
  border-radius: 5px;
}
/* 定义关键帧 */
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
/* 应用动画到类名 */
.spin {
  animation: spin 5s linear infinite;
}
:deep(.customRadio) {
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
  .wd-radio {
    margin-right: 0px !important;
    .wd-radio__label {
      min-width: 46px !important;
      padding: 5px !important;
    }
  }
}
</style>

import { defineStore } from 'pinia'
import { ref } from 'vue'
import { SubDetailRes } from '@/service/voice-scenic/index.d'
import { getSubScenicDetail } from '@/service/voice-scenic'

export const useAudioStore = defineStore(
  'audio',
  () => {
    const bgAudioManager = ref(null) // 后台音频控制器
    const IsReadyPlay = ref(false)
    const isContinuityPlay = ref(false) // 是否连续播放
    const isNowPlayingScenic = ref(false) // 是不是当前正在播放的景点
    const sliderIndex = ref(0) // 音频播放页进度条
    const currentTimeText = ref('00:00') // 当前播放进度
    // 音乐是否播放
    const isPlaying = ref(false)
    // 当前播放数据对像
    const nowPlayObj = ref<Partial<SubDetailRes>>({})
    // 音频列表
    const voiceSubList = ref<Partial<SubDetailRes>[]>([])
    // 当前播放id
    const nowPlayId = ref()
    // 当前播放倍速,播放倍速 可取值：0.5/0.8/1.0/1.25/1.5/2.0
    const speed = ref(1)

    // 打开页面的数据
    const currentPlayObj = ref<Partial<SubDetailRes>>({})
    const currentVoiceSubList = ref<Partial<SubDetailRes>[]>([])

    const create = () => {
      const { name, id, voiceFileUrl, thumbnail } = nowPlayObj.value
      nowPlayId.value = id
      if (!bgAudioManager.value) {
        bgAudioManager.value = uni.getBackgroundAudioManager()
        bgAudioManager.value.onPlay(() => {
          bgAudioManager.value.playbackRate = speed.value // 设置初始倍速
          isPlaying.value = true
        })
        bgAudioManager.value.onPause(() => {
          isPlaying.value = false
        })
        bgAudioManager.value.onStop(() => {
          isPlaying.value = false
          sliderIndex.value = 0
          currentTimeText.value = '00:00'
          console.log('onStop')
        })
        bgAudioManager.value.onCanplay(() => {
          setTimeout(() => {
            IsReadyPlay.value = true
          }, 500)
        })
        bgAudioManager.value.onEnded(() => {
          isPlaying.value = false
          // 播放结束，自动播放下一首
          if (isContinuityPlay.value) {
            onTapAudio('next')
          }
        })
        bgAudioManager.value.onPrev(() => {
          isPlaying.value = false
          onTapAudio('prev')
        })
        bgAudioManager.value.onNext(() => {
          isPlaying.value = false
          onTapAudio('next')
        })
        bgAudioManager.value.onError((e) => {
          console.log('播放错误 >>>', e)
        })
      }
      sliderIndex.value = 0
      currentTimeText.value = '00:00'
      bgAudioManager.value.title = name
      bgAudioManager.value.singer = '嗨行导游'
      bgAudioManager.value.coverImgUrl = thumbnail
      bgAudioManager.value.src = voiceFileUrl
    }

    const createAudioManager = () => {
      if (bgAudioManager.value) {
        // 已经创建音频实例
        if (nowPlayObj.value.id === nowPlayId.value) {
          // 当前音频播放
          if (isPlaying.value) {
            bgAudioManager.value.pause()
          } else {
            bgAudioManager.value.play()
          }
        } else {
          // 切换其他音频，更新音频数据并播放
          create()
          bgAudioManager.value.play()
        }
      } else {
        create()
      }
    }
    const onTapAudio = (tapType: string) => {
      const index = voiceSubList.value.findIndex((item) => item.id === nowPlayId.value)
      if (tapType == 'next' && index !== voiceSubList.value.length - 1) {
        nowPlayObj.value = voiceSubList.value[index + 1]
      } else if (tapType == 'prev' && index !== 0) {
        nowPlayObj.value = voiceSubList.value[index - 1]
      } else {
        if (index === 0) {
          uni.showToast({
            title: '已经是第一个',
            icon: 'none',
          })
        } else {
          uni.showToast({
            title: '已经是最后一个',
            icon: 'none',
          })
        }
        return
      }
      if (nowPlayObj.value.voiceFileUrl) {
        createAudioManager()
      } else {
        // 没有音频文件
        getSubScenicDetail({ id: nowPlayObj.value.id }).then((res) => {
          nowPlayObj.value = res.data
          if (tapType == 'next') {
            voiceSubList.value[index + 1] = res.data
          } else if (tapType == 'prev') {
            voiceSubList.value[index - 1] = res.data
          }
          createAudioManager()
        })
      }
    }

    const isIOS = uni.getDeviceInfo().platform === 'ios' // 判断是否是IOS
    // 修改播放倍速
    const changeSpeed = (speedValue: number) => {
      speed.value = speedValue
      if (!bgAudioManager.value) {
        return
      }
      if (isIOS) {
        // 暂停播放
        bgAudioManager.value.pause()
        // 变更播放倍速
        bgAudioManager.value.playbackRate = speedValue // 变更播放倍速
        // 开始播放
        bgAudioManager.value.play()
      } else {
        // 变更播放倍速
        bgAudioManager.value.playbackRate = speedValue // 变更播放倍速
      }
    }

    return {
      nowPlayId,
      voiceSubList,
      nowPlayObj,
      isPlaying,
      isContinuityPlay,
      IsReadyPlay,
      bgAudioManager,
      createAudioManager,
      currentPlayObj,
      currentVoiceSubList,
      isNowPlayingScenic,
      sliderIndex,
      currentTimeText,
      speed,
      changeSpeed,
      isIOS,
    }
  },
  {
    persist: false,
  },
)

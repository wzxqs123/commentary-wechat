/*
 * @Author: Czy
 * @Date: 2024-10-18 09:48:28
 * @FilePath: /museum-wechat/src/utils/common.ts
 *
 */
export const validIdCard = (str: any) => {
  var str = str
  const reg =
    /^[1-9]\d{5}[1-9]\d{3}((0[1-9])|(1[0-2]))((0[1-9])|([1-2]\d)|(3[0-1]))((\d{4})|(\d{3}[Xx]))$/
  // 用于存储结果
  const result = {} as any
  if (reg.test(str)) {
    let sum = 0
    const arrID = str.split('')
    const arrWi = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
    const arrY = [1, 0, 10, 9, 8, 7, 6, 5, 4, 3, 2]
    for (let i = 0; i < arrWi.length; i++) {
      sum += arrID[i] * arrWi[i]
    }
    sum %= 11
    let lastID = arrID[arrID.length - 1]
    if (lastID == 'X' || lastID == 'x') {
      lastID = 10
    }
    if (arrY[sum] == lastID) {
      result.check = true
      result.birthday = str.substr(6, 8)
      result.cityCode = str.substr(0, 6)
      result.gender = str.substr(14, 3) % 2 == 0 ? '女' : '男'
      result.age = getAge(str.substr(6, 4) + '-' + str.substr(10, 2) + '-' + str.substr(12, 2))
    } else {
      result.check = false
      result.error = '身份证号码输入错误'
    }
  } else {
    result.check = false
    result.error = '身份证号码格式有误'
  }
  return result
}
// 根据出生日期，计算现在的年龄
/**
 * @param {string} strAge xxxx-xx-xx
 */
export const getAge = (strAge: any) => {
  const birArr = strAge.split('-')
  const birYear = birArr[0]
  const birMonth = birArr[1]
  const birDay = birArr[2]

  d = new Date()
  const nowYear = d.getFullYear()
  const nowMonth = d.getMonth() + 1 // 记得加1
  const nowDay = d.getDate()
  let returnAge: number

  if (birArr == null) {
    return false
  }
  var d = new Date(birYear, birMonth - 1, birDay)
  if (d.getFullYear() == birYear && d.getMonth() + 1 == birMonth && d.getDate() == birDay) {
    if (nowYear == birYear) {
      returnAge = 0 //
    } else {
      const ageDiff = nowYear - birYear //
      if (ageDiff > 0) {
        if (nowMonth == birMonth) {
          const dayDiff = nowDay - birDay //
          if (dayDiff < 0) {
            returnAge = ageDiff - 1
          } else {
            returnAge = ageDiff
          }
        } else {
          const monthDiff = nowMonth - birMonth //
          if (monthDiff < 0) {
            returnAge = ageDiff - 1
          } else {
            returnAge = ageDiff
          }
        }
      } else {
        return '出生日期晚于今天，数据有误' // 返回-1 表示出生日期输入错误 晚于今天
      }
    }
    return returnAge
  } else {
    return '输入的日期格式错误！'
  }
}

export const WEEK_TEXT_MAP = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']

export const SEARCH_KEYWORD_LIST = 'keywordList'

/**
 * 将经纬度转换为弧度rad
 * @param d
 * @returns
 */
const rad = (d) => {
  return (d * Math.PI) / 180.0
}
/**
 * 计算两个经纬度之间的距离
 * @param lat1
 * @param lng1
 * @param lat2
 * @param lng2
 * @returns
 */
export const getDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const radLat1 = rad(lat1)
  const radLat2 = rad(lat2)
  const a = radLat1 - radLat2
  const b = rad(lng1) - rad(lng2)
  let s =
    2 *
    Math.asin(
      Math.sqrt(
        Math.pow(Math.sin(a / 2), 2) +
          Math.cos(radLat1) * Math.cos(radLat2) * Math.pow(Math.sin(b / 2), 2),
      ),
    )
  s = s * 6378.137 // EARTH_RADIUS;
  s = Math.round(s * 10000) / 10000 //输出为公里

  const distance = s * 1000 // 单位m

  console.info('距离是', distance)
  return distance
}

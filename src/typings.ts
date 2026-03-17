/*
 * @Author: Czy
 * @Date: 2024-09-14 09:51:48
 * @FilePath: /museum-wechat/src/typings.ts
 *
 */
// 全局要用的类型放到这里

type IResData<T> = {
  code: number
  msg: string
  data: T
}

// uni.uploadFile文件上传参数
type IUniUploadFileOptions = {
  file?: File
  files?: UniApp.UploadFileOptionFiles[]
  filePath?: string
  name?: string
  formData?: any
}

type IUserInfo = {
  nickname?: string
  avatar?: string
  /** 微信的 openid，非微信没有这个字段 */
  openid?: string
  token?: string
}

enum TestEnum {
  A = 'a',
  B = 'b',
}

interface Result<T> {
  code: number
  data: T
  msg: string
}
interface PageResult<T> {
  list(list: any): unknown
  code: number
  rows: T[]
  total: number
  msg: string
}
interface Page {
  pageNum: number
  pageSize: number
}

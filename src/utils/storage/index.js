/**********************************
 * @FilePath: index.js
 * @Author: Ronnie Zhang
 * @LastEditor: Ronnie Zhang
 * @LastEditTime: 2023/12/04 22:46:07
 * @Email: zclzone@outlook.com
 * Copyright © 2023 Ronnie Zhang(大脸怪) | https://isme.top
 **********************************/

import { createStorage } from './storage'

const prefixKey = 'vue-naive-admin_'

export function createLocalStorage(option = {}) {
  return createStorage({
    prefixKey: option.prefixKey || '',
    storage: localStorage,
  })
}

export function createSessionStorage(option = {}) {
  return createStorage({
    prefixKey: option.prefixKey || '',
    storage: sessionStorage,
  })
}
// 创建本地存储（关闭页面还在 → localStorage） option = { prefixKey: 'vue-naive-admin_' }
export const lStorage = createLocalStorage({ prefixKey })
// 创建会话存储（关闭页面就没 → sessionStorage）
export const sStorage = createSessionStorage({ prefixKey })

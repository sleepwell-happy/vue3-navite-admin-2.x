/**********************************
 * @Author: Ronnie Zhang
 * @LastEditor: Ronnie Zhang
 * @LastEditTime: 2024/01/06 17:18:40
 * @Email: zclzone@outlook.com
 * Copyright © 2023 Ronnie Zhang(大脸怪) | https://isme.top
 **********************************/

import { defineStore } from 'pinia'
// 定义一个store,名字叫router
export const useRouterStore = defineStore('router', () => {
  // 获取路由实例（就是你平时用的 router.push / replace）
  const router = useRouter()
  // 获取当前路由信息（就是当前页面地址、参数等）
  const route = useRoute()

  function resetRouter(accessRoutes) {
    accessRoutes.forEach((item) => {
      // router.hasRoute(名称):判断路由是否存在
      // router.removeRoute(名称):删除一个路由
      router.hasRoute(item.name) && router.removeRoute(item.name)
    })
  }

  return {
    router,
    route,
    resetRouter,
  }
})

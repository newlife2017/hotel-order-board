# 多门店酒店订单管理看板

[手边酒店](https://www.shoubianjiudian.com/) 的独立 uni-app / Vue 3 示例。总部看三家店的八笔订单，湖畔店前台只处理本店三笔。可切换账号、筛选门店、看订单详情，模拟接单、入住和离店。

<img src="hq.png" alt="总部八笔订单" width="31%"> <img src="store.png" alt="湖畔店三笔订单" width="31%"> <img src="arrivals.png" alt="接单后总部今日到店三笔" width="31%">

[在线演示](https://www.shoubianjiudian.com/tool/hotel-order-board/)

## 跑一下

在 HBuilderX 中导入含 pages.json 的目录，运行到浏览器。独立示例使用本地数据，不用配置接口。H5 已实测，微信小程序已编译，未做真机联调。

1. 总部点「待确认」，A101 今天入住，C302 明天入住。
2. 切到上方「湖畔店」，点 A101 的「确认接单」。回到总部，待确认从 2 降到 1，今日到店从 2 增到 3。
3. 用古城店账号确认 C302。今天到店仍是 3 单。点「重置示例」恢复。

## 在自己的页面用

复制整个 `components/shoubian-orders` 目录。使用下面的单页试跑，固定日期方便复现。

```vue
<template>
  <shoubian-orders scope="store-1" :orders="rows" today="2026-12-25"
    :can-handle="true" @handle="inspect" />
</template>
<script setup>
import ShoubianOrders from '@/components/shoubian-orders/shoubian-orders.vue'
const rows = [{
  id: 'A101', storeId: 1, shop: '湖畔店', room: '庭院大床房',
  start: '2026-12-25', end: '2026-12-26', amount: 328, status: 'pending'
}]
function inspect(event) { console.log(event) }
</script>
```

- `orders` 传当前账号和筛选范围内的完整订单数组，订单 id 全局唯一，amount 单位为元，note 可选。分页时请由接口返回全量统计。
- `scope` 是账号和门店范围的标识。值变化时收起详情，清除待办筛选。日期按门店当地日历日传入，跨日更新 today。
- `pending` 待确认和 `refund` 申请退款不限制日期。今日到店看 `booked` 的入住日，今日离店看 `staying` 的离店日。`done` 只在全部订单中显示。
- `canHandle` 默认关闭。打开后，接单、入住、离店只派发 `handle` 事件，带 id、storeId、status。上面的例子只打印事件，完整示例在 pages/index/demo.js 中模拟回写。退款申请只展示原因。

示例按一单一段住宿处理。正式项目由服务端按账号限制查询范围，写入前再核对所属门店、操作权限和最新状态。页面切换不能代替鉴权。示例不收退款、不锁房、不发送通知。

MIT 许可仅覆盖本仓库独立组件和示例。

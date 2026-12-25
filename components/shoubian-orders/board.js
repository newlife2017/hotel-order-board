// 日期是门店当地日历日 YYYY-MM-DD。四项待办不是全部历史订单。
export const scenes = [
  { id: 'confirm', title: '待确认' },
  { id: 'arrive', title: '今日到店' },
  { id: 'leave', title: '今日离店' },
  { id: 'refund', title: '退款申请' }
]

export const labels = {
  pending: '待确认', booked: '待入住', staying: '在住',
  refund: '申请退款', done: '已离店'
}

export const actions = { pending: '确认接单', booked: '办理入住', staying: '办理离店' }

export function sceneOf(order, today) {
  if (order.status === 'pending') return 'confirm'
  if (order.status === 'refund') return 'refund'
  if (order.status === 'booked' && order.start === today) return 'arrive'
  if (order.status === 'staying' && order.end === today) return 'leave'
  return ''
}

export function summarize(orders, today) {
  const counts = { confirm: 0, arrive: 0, leave: 0, refund: 0 }
  for (const row of orders) {
    const scene = sceneOf(row, today)
    if (scene) counts[scene]++
  }
  return counts
}

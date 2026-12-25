import { sceneOf } from '../../components/shoubian-orders/board.js'
export const shops = ['湖畔店', '南站店', '古城店']
export function dateAt(base, shift) {
  const date = new Date(base.getFullYear(), base.getMonth(), base.getDate() + shift)
  return [date.getFullYear(), date.getMonth()+1, date.getDate()].map(n => String(n).padStart(2,'0')).join('-')
}
export function seed(base) {
  return [
    ['A101',1,'庭院大床房',0,1,328,'pending','今天到店，预计 18 点抵达。请先确认有房。'],
    ['B201',2,'舒适双床房',0,2,576,'booked','预订两晚，安排安静房间。'],
    ['C301',3,'观景家庭房',-2,0,896,'staying','今日离店，需核对房费和押金。'],
    ['A102',1,'湖景双床房',1,2,398,'refund','行程有变，申请退款。本例仅展示申请，不处理资金。'],
    ['C302',3,'古城大床房',1,2,268,'pending','明天入住，确认后不计入今日到店。'],
    ['B202',2,'舒适大床房',-1,0,268,'staying','今日离店，开具住宿清单。'],
    ['C303',3,'观景大床房',0,1,358,'booked','客人预计晚到。'],
    ['A103',1,'湖景大床房',-1,1,796,'staying','明日离店，今天无需办理。']
  ].map(([id,storeId,room,start,end,amount,status,note]) => ({
    id,storeId,shop:shops[storeId-1],room,start:dateAt(base,start),end:dateAt(base,end),amount,status,note
  }))
}
// 只模拟本地数据，真实项目由服务端按登录身份返回允许访问的订单并再次校验写入。
export function advance(orders, role, payload, today) {
  const row = orders.find(o => o.id === payload.id && o.storeId === role)
  if (!role || !row || role !== payload.storeId || row.status !== payload.status) return false
  const next = { confirm:'booked', arrive:'staying', leave:'done' }[sceneOf(row,today)]
  if (!next) return false
  row.status = next
  return true
}

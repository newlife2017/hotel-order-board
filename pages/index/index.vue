<template>
  <view class="desk">
    <view class="hero">
      <view class="line"><text>模拟账号 · {{ today }}</text><button @click="reset">重置示例</button></view>
      <view class="name">{{ role ? shops[role-1]+' · 前台' : '总部 · 三店总览' }}</view>
      <view class="sub">{{ role ? '仅处理本店订单' : '跨店查看 · 只读' }}</view>
      <view class="line roles">
        <button v-for="(name,i) in roles" :key="name" :class="{on:i===role}" @click="select(i)">{{ name }}</button>
      </view>
    </view>
    <view v-if="!role" class="line filter"><text>所属门店</text>
      <button v-for="(item,i) in filters" :key="item" :class="{picked:i===store}" @click="filter(i)">{{ item }}</button>
    </view>
    <view v-if="tip" class="tip">{{ tip }}</view>
    <shoubian-orders :key="revision" :scope="scope" :orders="visible" :today="today" :can-handle="role > 0" @handle="handle"/>
    <view class="notice">仅使用模拟订单，刷新后恢复。退款申请仅供查看。</view>
  </view>
</template>
<script setup>
import { ref, computed } from 'vue'
import ShoubianOrders from '../../components/shoubian-orders/shoubian-orders.vue'
import { labels } from '../../components/shoubian-orders/board.js'
import { shops, seed, dateAt, advance } from './demo.js'
const roles = ['总部', ...shops]
const filters = ['全部', ...shops]
const role = ref(0), store = ref(0), revision = ref(0), tip = ref('')
const base = new Date()
const today = dateAt(base,0)
const orders = ref(seed(base))
const scope = computed(() => role.value + '/' + store.value)
const visible = computed(() => {
  const id = role.value || store.value
  return id ? orders.value.filter(o => o.storeId === id) : orders.value
})
function select(i) { role.value = i; filter(0) }
function filter(i) { store.value = i; tip.value = '' }
function reset() { select(0); orders.value = seed(base); revision.value++ }
function handle(event) {
  if (!advance(orders.value, role.value, event, today)) {
    tip.value = '订单状态已变化，请重新核对'
    return
  }
  const row = orders.value.find(o => o.id === event.id)
  tip.value = row.id + ' 已更新为「' + labels[row.status] + '」'
}
</script>
<style scoped>
.desk{max-width:500px;margin:0 auto;padding:14px;box-sizing:border-box;background:#eff4f2;color:#163c40;font:14px/1.5 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;text-align:left}
.line{display:flex;align-items:center;justify-content:space-between}
.desk .line button{font-size:13px;color:inherit;line-height:1.5;padding:6px 4px;margin:0;background:transparent;border:0;cursor:pointer;border-radius:8px}
.desk .line button::after{border:0}
.hero{background:radial-gradient(ellipse at 100% 0%,#1d7466,transparent 68%),#10393d;border-radius:17px;color:#dbf4e9;padding:12px 16px 16px;font-size:13px;margin-bottom:14px}
.hero .name{font-size:23px;margin:6px 0 2px;font-weight:700;color:white}
.hero .sub{color:#c1e3d8}
.roles{padding:4px;background:#082c32a6;margin-top:16px;border-radius:11px}
.desk .roles button{flex:1;white-space:nowrap}
.desk .roles button.on{background:white;color:#15413b;font-weight:650}
.desk .filter{margin:0 0 14px;font-size:12px}
.desk .filter .picked{background:#d6ebe4;color:#085e51;font-weight:650}
.tip{background:#d4f1e5;padding:9px 12px;border-radius:10px;margin-bottom:12px;color:#105b4c}
.notice{font-size:12px;text-align:center;color:#566c67;margin:19px 0}
</style>

<template>
  <view class="ob">
    <view class="ob-tiles">
      <button v-for="item in scenes" :key="item.id" class="ob-tile"
        :class="{active: tab === item.id}" @click="choose(item.id)">
        <text class="ob-value">{{ counts[item.id] }}</text>
        <text>{{ item.title }}</text>
      </button>
    </view>
    <view class="ob-line ob-heading">
      <text>{{ title }} · {{ rows.length }} 单</text>
      <button class="ob-link" @click="choose('')">全部订单</button>
    </view>
    <view v-if="!rows.length" class="ob-empty">当前没有这类订单</view>
    <view v-for="r in rows" :key="r.id" class="ob-card">
      <view class="ob-line">
        <text class="ob-store">{{ r.shop }} · {{ r.id }}</text>
        <text class="ob-badge" :class="'s-' + r.status">{{ labels[r.status] }}</text>
      </view>
      <view class="ob-line ob-name">
        <text>{{ r.room }}</text><text>¥{{ r.amount }}</text>
      </view>
      <view class="ob-date">{{ r.start.slice(5) }} 入住　—　{{ r.end.slice(5) }} 离店</view>
      <view class="ob-line ob-foot">
        <button class="ob-link" @click="openId = openId === r.id ? '' : r.id">
          {{ openId === r.id ? '收起详情' : '订单详情' }}
        </button>
        <button v-if="canHandle && r.scene && r.action" class="ob-action"
          @click="$emit('handle', { id: r.id, storeId: r.storeId, status: r.status })">{{ r.action }}</button>
        <text v-else class="ob-hint">{{ r.status === 'refund' ? '请核对退款原因' : canHandle ? '暂无待办' : '总部查看' }}</text>
      </view>
      <view v-if="openId === r.id" class="ob-info">{{ r.note || '暂无备注' }}</view>
    </view>
  </view>
</template>
<script setup>
import { ref, computed, watch } from 'vue'
import { actions, labels, scenes, sceneOf, summarize } from './board.js'
const props = defineProps({
  orders: { type: Array, default: () => [] },
  today: { type: String, required: true },
  scope: { type: String, required: true },
  canHandle: { type: Boolean, default: false }
})
defineEmits(['handle'])
const tab = ref('')
const openId = ref('')
const counts = computed(() => summarize(props.orders, props.today))
const title = computed(() => scenes.find(s => s.id === tab.value)?.title || '全部订单')
const rows = computed(() => props.orders.map(r => ({
  ...r, scene: sceneOf(r, props.today), action: actions[r.status]
})).filter(r => !tab.value || r.scene === tab.value))
function choose(id) {
  tab.value = id
  openId.value = ''
}
watch(() => [props.scope, props.today], () => choose(''))
</script>
<style scoped>
.ob {color:#163c40;font-size:14px;line-height:1.5;text-align:left}
.ob button{font:inherit;line-height:1.45;margin:0;padding:0;border:0;background:none;border-radius:0;cursor:pointer;color:inherit}
.ob button::after{border:0}
.ob-tiles,.ob-line{display:flex;justify-content:space-between;align-items:center}
.ob-tiles{gap:5px}
.ob .ob-tile{flex:1;padding:9px 0 11px;background:white;border-radius:12px;font-size:12px;white-space:nowrap;box-shadow:0 2px 5px #18393408}
.ob .ob-tile.active,.ob .ob-action{background:#087968;color:white}
.ob-value{display:block;font-size:24px;line-height:1.4;font-weight:700;font-variant-numeric:tabular-nums}
.ob-heading{margin:18px 1px 10px;font-size:16px;font-weight:650}
.ob .ob-link{font-size:14px;color:#087666;padding:5px 0}
.ob-card,.ob-empty{padding:14px 16px;margin-bottom:12px;border-radius:16px;background:white;box-shadow:0 3px 9px #163c4008}
.ob-empty{padding:40px 6px;text-align:center;color:#657779}
.ob-store,.ob-date,.ob-hint{color:#576a70;font-size:13px}
.ob-badge{color:#52696a;background:#edf2f1;border-radius:6px;font-size:12px;padding:3px 8px}
.s-pending{color:#95500b;background:#fff1db}
.s-booked{color:#1460a4;background:#e9f3ff}
.s-staying{color:#096858;background:#dff5eb}
.s-refund{color:#a93237;background:#ffedea}
.ob-name{font-weight:650;font-size:17px;margin:10px 0 3px}
.ob-foot{border-top:1px solid #edf2ef;padding-top:10px;margin-top:12px}
.ob .ob-action{font-weight:600;font-size:14px;padding:7px 14px;border-radius:9px}
.ob-info{margin-top:9px;padding:11px;border-radius:9px;background:#f2f7f5;font-size:13px}
</style>

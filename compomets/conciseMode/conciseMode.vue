/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/27
* @Description:简洁模式面板
*/
<template name='concise-mode'>
	  <view class="concise-chooseExpress">
	    <view class="concise-table">
	      <view class="concise-row">
	        <view class="concise-cell-full">
	          <view class="concise-label">快递公司</view>
	          <view class="concise-content-full-2">
	            <picker class="concise-inputs" mode="selector" :range="JSON.parse(JSON.stringify(expressData.expressArray))" :value="expressData.expressIndex" @change="handleExpressChange">
	              <view>{{expressData.expressArray[expressData.expressIndex] || '请选择'}}</view>
	            </picker>
	          </view>
	        </view>
	      </view>
	    </view>
	  </view>
</template>

<script>
	export default {
		name:'concise-mode',
		props:{
			expressData:{
				type: Object, 
				default() {
					return {};
				},
				expressArray:{
					type: Array,
					default() {
						return [];
					},
				},
				payTypeArray:{
					type: Array,
					default() {
						return [];
					},
				},								
			}
		},
		data() {
			return {
				
			}
		},
		methods: {
			//快递公司滚动选择器事件
			handleExpressChange(e) {
				this.$emit('handleExpressChange', e)
			},
		}
	}
</script>

<style>
.concise-chooseExpress {
  padding: 8rpx 30rpx;
  position: relative;
  color: #666;
}
.concise-table {
  width: 100%;
}
.concise-row {
  display: flex;
  height:  78rpx; 
}
.concise-cell-full {
  display: flex;
  align-items: center;
  font-size: 30rpx;
  vertical-align: middle;
  transition: all 0.1s linear;
  overflow: hidden;
  width: 100%;
}
.concise-cell:active {
  background-color: rgba(250, 250, 250, 0.9);
  color: cadetblue;
}
.concise-cell .concise-label, .concise-cell-full .concise-label {
  font-size: 30rpx;
  color: #333;
  width: 150rpx;
  flex-shrink: 0;
}
.concise-content-full-2{
  flex-shrink: 1;
  overflow: hidden;
  width: 100%;
  text-align: center;
  line-height:25px;
  height:25px;
  background: #f5f5f5;
  position: relative;
  border-radius: 6px;
}
.concise-content-full-2 .concise-inputs {
  width: 100%;
  display: inline-block;
  vertical-align: middle;
}
.concise-content .concise-inputs{
  border-bottom: 1rpx solid #999;
  color: #666;
}
</style>

/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/04/01
* @Description:企业模式面板
*/
<template name="company-mode">
	<view class="company-chooseExpress">
		<view class="company-table">
			<view class="company-row">
				<view class="company-cell-full">
					<view class="company-label">快递公司</view>
					<view class="company-content-full-2">
						<picker class="company-inputs" mode="selector" :range="JSON.parse(JSON.stringify(expressData.expressArray))" :value="expressData.expressIndex"
						 @change="handleExpressChange" >
							<view>{{expressData.expressArray[expressData.expressIndex] || '请选择'}}</view>
						</picker>
					</view>
				</view>
			</view>
			<!-- 业务类型 -->
			<view class="normal-row">
				<view class="normal-cell-full">
					<view class="normal-label">业务类型</view>
					<view class="normal-content-full-2">
						<picker
							class="normal-inputs"
							mode="selector"
							:range="JSON.parse(JSON.stringify(expressData.expTypeArray))"
							:value="expressData.expTypeIndex"
							@change="handleExpTypeChange"
						>
							<view>{{ expressData.expTypeArray[expressData.expTypeIndex] || '请选择' }}</view>
					
						</picker>
					</view>
				</view>
			</view>
			<view class="company-row">
				<view class="company-cell-full">
					<view class="company-label">支付方式</view>
					<view class="company-content-full-2">
						<picker class="company-inputs" 
							:value="expressData.payTypeIndex" 
							:range="expressData.payTypeArray" 
							range-key="paytypename"
							@change="handlePayTyprChange">
							<view>{{expressData.payTypeArray[expressData.payTypeIndex].paytypename || '请选择'}}</view>
						</picker>
					</view>
				</view>
			</view>
			<view class="company-row" v-if="expressData.showMonthCode">
				<view class="company-cell-full">
					<view class="company-label">月结账号</view>
					<view class="company-content-full">
						<view v-if="expressData.eps_month_code">
							{{expressData.eps_month_code}}
						</view>
						<view v-else>无</view>
					</view>
				</view>
			</view>
			<view class="company-mbox">
				<view class="company-goodtypebox company-dd">
					<view class="company-label company-goodtype">{{expressData.express[expressData.expressIndex].eps_name=='EMS'?'内件':'物品类型'}}</view>
					<view class="company-goodstype company-bgood">
						<view @click.stop="showModalStatus">{{expressData.Index==5?expressData.othergoodsType: expressData.goodsType[expressData.Index].value}}</view>
					</view>
					<!-- <view class="company-more" @click.stop="showMore">
						<text class='company-moreicon'>&#xe617;</text>
					</view> -->
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name:'company-mode',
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
				expTypeArray: {
					type: Array,
					default() {
						return [];
					}
				}							
			}
		},
		// props:['expressData'],
		data() {
			return {
			
			}
		},
		methods: {
			//快递公司滚动选择器事件
			handleExpressChange(e){
				this.$emit('handleExpressChange',e)
			},
			//支付方式滚动选择器事件
			handlePayTyprChange(e){
				this.$emit('handlePayTyprChange',e)
			},
			//业务类型
			handleExpTypeChange(e) {
				this.$emit('handleExpTypeChange',e);
			},
			//物品类型选择弹出框
			showModalStatus(){
				this.$emit('showModalStatus')
			},
			//更多设置弹出框
			showMore(){
				this.$emit('showMore')
			}
		}
	}
</script>

<style>
	.company-chooseExpress {
		padding: 8rpx 30rpx;
		position: relative;
		color: #666;
	}

	.company-chooseExpress input {
		border-bottom: 1rpx solid #999;
	}

	.company-empty {
		text-align: center;
		display: inline-block;
		padding: 0 10rpx;
		font-size: 30rpx;
		line-height: 50rpx;
		border-bottom: 1px solid currentColor;
		position: relative;
		left: 50%;
		transform: translateX(-50%);
	}

	.company-table {
		width: 100%;
	}

	.company-row {
		display: flex;
		height: 78rpx;
	}

	.company-more {
		width: 50%;
		text-align: right;
	}
	
	.company-moreicon{
		font-family: iconfont;
		font-size: 25px;
	}

	.company-cell {
		display: flex;
		align-items: flex-end;
		font-size: 30rpx;
		vertical-align: middle;
		padding: 20rpx;
		transition: all 0.1s linear;
		overflow: hidden;
	}

	.company-cell-left {
		width: 65%;
		flex: 65%;
	}

	.company-cell-right .company-more {
		display: flex;
		align-items: center;
		justify-content: flex-end;
	}

	.company-item-line .company-more {
		flex-shrink: 0;
		flex-wrap: nowrap;
	}

	.company-line-left-box {
		width: 100%;
		display: flex;
	}

	.company-item-baoyou-title {
		color: #333333;
	}

	.company-cell2 {
		padding: 0 20rpx !important;
	}

	.company-input-width-2 {
		width: 100rpx;
		text-align: center;
	}

	.company-mbox {
		font-size: 30rpx;
		display: flex;
		flex-wrap: nowrap;
		padding-bottom: 5px;
		margin-top: 10rpx;
	}

	.company-baoyou {
		width: 100%;
	}

	.company-radio-group {
		width: 100%;
		display: flex;
		justify-content: space-between;
	}

	.company-goodtypebox {
		display: flex;
		flex-wrap: nowrap;
		width: 100%
	}

	.company-goodtype {
		color: #333;
		width: 150rpx;
		flex-shrink: 0;
	}

	.company-bgood {
		width: 50%;
		height: 25px;
		line-height: 25px;
		text-align: center;
		background: #eef3f9;
		overflow: hidden;
		border-radius: 6px;
	}

	.company-left-box {
		flex-grow: 1;
		display: flex;
		justify-content: flex-end;
	}

	.company-baoyou {
		flex-shrink: 0;
	}

	.company-item-line {
		display: flex;
		font-size: 30rpx;
		padding-bottom: 20rpx;
		align-items: center;
		justify-content: flex-end;
	}

	.company-cell-full {
		display: flex;
		align-items: center;
		font-size: 30rpx;
		vertical-align: middle;
		transition: all 0.1s linear;
		overflow: hidden;
		width: 100%;
	}

	.company-cell:active {
		background-color: rgba(250, 250, 250, 0.9);
		color: cadetblue;
	}

	.company-cell .company-label,
	.company-cell-full .company-label {
		font-size: 30rpx;
		color: #333;
		width: 150rpx;
		flex-shrink: 0;
	}

	.company-yewutype {
		width: 150rpx;
	}

	.company-content {
		overflow: hidden;
		vertical-align: middle;
		width: 57%;
		float: right;
		text-align: center;
	}

	.company-content-full-2 {
		flex-shrink: 1;
		overflow: hidden;
		vertical-align: middle;
		width: 100%;
		text-align: center;
		line-height: 25px;
		height: 25px;
		background: #eef3f9;
		border-radius: 6px;
	}

	.company-content-full-2 .company-inputs {
		width: 100%;
		display: inline-block;
		vertical-align: middle;
	}

	.company-content .company-inputs {
		border-bottom: 1rpx solid #999;
		color: #666;
	}

	.company-commodity_attr_box {
		width: 100%;
		overflow: hidden;
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 2000;
		background: #fff;
		padding-top: 20rpx;
	}
	/* 业务类型样式 */
	.normal-row {
		display: flex;
		height: 78rpx;
	}
	.normal-cell-full {
		display: flex;
		align-items: center;
		font-size: 30rpx;
		vertical-align: middle;
		transition: all 0.1s linear;
		overflow: hidden;
		width: 100%;
		height: 60rpx;
		margin-top: 10rpx;
		border-radius: 15rpx;
	}
	.normal-cell-full .normal-label {
		width: 150rpx;
		font-size: 30rpx;
		color: #333;
		flex-shrink: 0;
	}
	.normal-content-full-2 {
		flex-shrink: 1;
		overflow: hidden;
		vertical-align: middle;
		width: 100%;
		float: right;
		text-align: center;
		line-height: 25px;
		height: 25px;
		background: #eef3f9;
		border-radius: 6px;
	}
	
	.normal-content-full-2 .normal-inputs {
		width: 100%;
		/* display: inline-block; */
		vertical-align: middle;
	}
	
	.normal-content-full-2 .normal-inputs {
		width: 100%;
		/* display: inline-block; */
		vertical-align: middle;
	}
	
	.normal-content .normal-inputs {
		border-bottom: 1rpx solid #999;
		color: #666;
	}
</style>

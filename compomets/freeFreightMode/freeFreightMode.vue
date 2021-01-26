/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/04/02
* @Description:包邮模式面板
*/
<template name="free-freight-mode">
	<view class="freeFreight-chooseExpress">
		<view class="freeFreight-table">
			<view class="freeFreight-row">
				<view class="freeFreight-cell-full">
					<view class="freeFreight-label">快递公司</view>
					<view class="freeFreight-content-full-2">
						<picker class="freeFreight-inputs" mode="selector" :range="JSON.parse(JSON.stringify(expressData.expressArray))" :value="expressData.expressIndex"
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
			<view class="freeFreight-row" v-if="expressData.showMonthCode">
				<view class="freeFreight-cell-full">
					<view class="freeFreight-label">月结账号</view>
					<view class="freeFreight-content-full">
						<view v-if="expressData.form.eps_month_code">
							{{expressData.form.eps_month_code}}
						</view>
						<view v-else>无</view>
					</view>
				</view>
			</view>
			<view class="freeFreight-mbox">
				<view class="freeFreight-goodtypebox freeFreight-dd">
					<view class="freeFreight-label freeFreight-goodtype">{{expressData.express[expressData.expressIndex].eps_name=='EMS'?'内件':'物品类型'}}</view>
					<view class="freeFreight-goodstype freeFreight-bgood">
						<view @click.stop="showModalStatus">{{expressData.Index==5?expressData.othergoodsType: expressData.goodsType[expressData.Index].value}}</view>
					</view>
					<!-- <view class="freeFreight-more" @click.stop="showMore">
						<text class='freeFreight-moreicon'>&#xe617;</text>
					</view> -->
				</view>
			</view>
			<view class='freeFreight-mboxby'>
				<view class='freeFreight-baoyou'>
					<radio-group class="freeFreight-radio-group" @change="radioChange">
						<label class="freeFreight-radio">
							<radio value="5" checked="true" />包邮
						</label>
						<label class="freeFreight-radio">
							<radio value="3" />半包邮
						</label>
						<label class="freeFreight-radio">
							<radio value="1" />不包邮
						</label>
					</radio-group>
				</view>
			</view>
			<view class='freeFreight-item-line' v-if="!expressData.form.confirm_box">
				<view class='freeFreight-line-left-box' v-if="expressData.form.isPinkage">
					<view class="freeFreight-cell freeFreight-cell2" v-if="expressData.form.eps_cost_model != 3">
						<view class="freeFreight-label">重量</view>
						<view class="freeFreight-input-2">
							<input @input="inputWeight" cursor-spacing="15" class="freeFreight-input-width-2" type="digit" :value="expressData.form.eps_weight" />
							<label>(kg)</label>
						</view>
					</view>
					<view class="freeFreight-cell freeFreight-cell2">
						<view class="freeFreight-label">运费</view>
						<view class="freeFreight-input-2">
							<input @input="inputCost" cursor-spacing="15" class="freeFreight-input-width-2" type="digit" :value="expressData.form.eps_actual_cost" />
							<label>(元)</label>
						</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'free-freight-mode',
		props: {
			expressData: {
				type: Object,
				default () {
					return {};
				},
				expressArray: {
					type: Array,
					default () {
						return [];
					},
				},
				payTypeArray: {
					type: Array,
					default () {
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
		data() {
			return {

			}
		},
		methods: {
			//快递公司滚动选择器事件
			handleExpressChange(e) {
				this.$emit('handleExpressChange', e)
			},
			//物品类型选择弹出框
			showModalStatus() {
				this.$emit('showModalStatus')
			},
			//业务类型
			handleExpTypeChange(e) {
				this.$emit('handleExpTypeChange',e);
			},
			//更多设置弹出框
			showMore() {
				this.$emit('showMore')
			},
			//包邮模式单选
			radioChange(e) {
				this.$emit('radioChange', e)
			},
			//重量输入框事件
			inputWeight(e) {
				this.$emit('inputWeight', e)
			},
			//运费输入框事件
			inputCost(e) {
				this.$emit('inputCost', e)
			}
		}
	}
</script>

<style>
	.freeFreight-chooseExpress {
		padding: 8rpx 30rpx;
		position: relative;
		color: #666;
	}

	.freeFreight-chooseExpress input {
		border-bottom: 1rpx solid #999;
	}

	.freeFreight-empty {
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

	.freeFreight-table {
		width: 100%;
	}

	.freeFreight-row {
		display: flex;
		height: 78rpx;
	}

	.freeFreight-more {
		width: 50%;
		text-align: right;
	}

	.freeFreight-cell {
		display: flex;
		align-items: flex-end;
		font-size: 30rpx;
		vertical-align: middle;
		padding: 20rpx;
		transition: all 0.1s linear;
		overflow: hidden;
	}

	.freeFreight-cell-left {
		width: 65%;
		flex: 65%;
	}

	.freeFreight-cell-right .freeFreight-more {
		display: flex;
		align-items: center;
		justify-content: flex-end;
	}

	.freeFreight-item-line .freeFreight-more {
		flex-shrink: 0;
		flex-wrap: nowrap;
	}

	.freeFreight-line-left-box {
		width: 100%;
		margin-top: 8px;
		display: flex;
	}

	.freeFreight-item-baoyou-title {
		color: #333333;
	}

	.freeFreight-cell2 {
		padding: 0 20rpx !important;
	}

	.freeFreight-input-width-2 {
		width: 100rpx;
		text-align: center;
	}

	.freeFreight-mbox {
		height: 78rpx;
		font-size: 30rpx;
		display: flex;
		flex-wrap: nowrap;
		/* padding: 20rpx; */
		margin-top: 10rpx;
	}

	.freeFreight-mboxby {
		padding-bottom: 5px;
	}

	.freeFreight-baoyou {
		width: 100%;
	}

	.freeFreight-radio {
		font-size: 16px;
	}

	.freeFreight-radio radio {
		transform: scale(0.9);
	}

	.freeFreight-radio-group {
		width: 100%;
		display: flex;
		justify-content: space-between;
	}

	.freeFreight-goodtypebox {
		display: flex;
		flex-wrap: nowrap;
		width: 100%
	}

	.freeFreight-goodtype {
		color: #333;
		width: 150rpx;
		line-height: 25px;
		height: 25px;
		flex-shrink: 0;
	}

	.freeFreight-bgood {
		width: 50%;
		height: 25px;
		line-height: 25px;
		text-align: center;
		background: #eef3f9;
		overflow: hidden;
		border-radius: 6px;
	}

	.freeFreight-left-box {
		flex-grow: 1;
		display: flex;
		justify-content: flex-end;
	}

	.freeFreight-baoyou {
		flex-shrink: 0;
	}

	.freeFreight-item-line {
		display: flex;
		font-size: 30rpx;
		align-items: center;
		justify-content: flex-end;
	}

	.freeFreight-cell-full {
		display: flex;
		align-items: center;
		font-size: 30rpx;
		vertical-align: middle;
		transition: all 0.1s linear;
		overflow: hidden;
		width: 100%;
	}

	.freeFreight-cell:active {
		background-color: rgba(250, 250, 250, 0.9);
		color: cadetblue;
	}

	.freeFreight-cell .freeFreight-label {
		font-size: 30rpx;
		color: #333;
		width: 74rpx;
		flex-shrink: 0;
	}

	.freeFreight-cell-full .freeFreight-label {
		font-size: 30rpx;
		color: #333;
		width: 150rpx;
		flex-shrink: 0;
	}

	.freeFreight-yewutype {
		width: 150rpx;
	}

	.freeFreight-content {
		overflow: hidden;
		vertical-align: middle;
		width: 57%;
		float: right;
		text-align: center;
	}

	.freeFreight-content-full-2 {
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

	.freeFreight-content-full-2 .freeFreight-inputs {
		width: 100%;
		display: inline-block;
		vertical-align: middle;
	}

	.freeFreight-content .freeFreight-inputs {
		border-bottom: 1rpx solid #999;
		color: #666;
	}

	.freeFreight-commodity_attr_box {
		width: 100%;
		overflow: hidden;
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 2000;
		background: #fff;
		padding-top: 20rpx;
	}

	.freeFreight-moreicon {
		font-family: iconfont;
		font-size: 25px;
	}

	.freeFreight-input-2 {
		display: flex;
		flex-wrap: nowrap;
		align-items: flex-end;
	}

	.freeFreight-input-width-s {
		width: 160rpx;
		display: inline-block;
		vertical-align: middle;
		font-size: 34rpx;
		line-height: 30rpx;
		color: #000;
		text-align: center;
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

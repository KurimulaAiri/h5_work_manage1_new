/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/04/07
* @Description:保单模式面板
*/
<template name='policy-mode'>
	<view class="policy-chooseExpress">
		<view class="policy-table">
			<view class="policy-row">
				<view class="policy-cell-full">
					<view class="policy-label">保单类型</view>
					<view class="policy-content-full-2" @click="showPolicyModal">
						<!-- #ifdef MP-WEIXIN || MP-ALIPAY -->
						{{expressData.displayValue}}
						<!-- #endif -->
						<!-- #ifdef H5 -->
						{{expressData.isInit ? expressData.displayValue.join(","): expressData.displayValue}}
						<!-- #endif -->
					</view>
				</view>
			</view>
			<view class="policy-row">
				<view class="policy-cell-full">
					<view class="policy-label">保单金额</view>
					<input @input="inputWarrantyCost" cursor-spacing="60" placeholder="请输入保单金额" class="input-width" type="digit"
					 :value="expressData.form.warranty_cost" />
					<label>元</label>
				</view>
			</view>
			<view class="policy-row">
				<view class="policy-cell-full">
					<view class="policy-label">*车牌号</view>
					<input @input="inputCarId" cursor-spacing="60" placeholder="请输入车牌号(必填)" class="input-width" :value="expressData.form.car_id" />
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'policy-mode',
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
			}
		},
		data() {
			return {

			}
		},
		methods: {
			//保单类型选择弹出框
			showPolicyModal() {
				this.$emit('showPolicyModal')
			},
			//保单金额输入框事件
			inputWarrantyCost(e) {
				this.$emit('inputWarrantyCost', e)
			},
			//车牌号输入框事件
			inputCarId(e) {
				this.$emit('inputCarId', e)
			},
		}
	}
</script>

<style>
	.policy-chooseExpress {
		padding: 8rpx 30rpx;
		position: relative;
		color: #666;
	}

	.policy-chooseExpress input {
		border-bottom: 1rpx solid #999;
	}

	.policy-table {
		width: 100%;
	}

	.policy-row {
		display: flex;
		height: 78rpx;
	}

	.policy-cell-full {
		display: flex;
		align-items: center;
		font-size: 30rpx;
		vertical-align: middle;
		transition: all 0.1s linear;
		overflow: hidden;
		width: 100%;
	}

	.policy-label,
	.policy-cell-full .policy-label {
		width: 150rpx;
		font-size: 30rpx;
		color: #333;
		flex-shrink: 0;
	}

	.policy-content-full-2 {
		flex-shrink: 1;
		overflow: hidden;
		vertical-align: middle;
		width: 100%;
		float: right;
		text-align: center;
		line-height: 25px;
		height: 25px;
		background: #f5f5f5;
		border-radius: 6px;
	}

	.policy-content-full-2 {
		width: 100%;
		display: inline-block;
		vertical-align: middle;
	}

	.input-width {
		width: 500rpx;
		display: inline-block;
		vertical-align: middle;
		font-size: 30rpx;
		line-height: 30rpx;
		color: #000;
		text-align: center;
	}

	.checkbox_label {
		display: flex;
		margin-left: 50rpx;
		margin-top: 20rpx;
	}
</style>

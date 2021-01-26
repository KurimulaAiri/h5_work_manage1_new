/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/04/03
* @Description:政务模式面板
*/
<template name='government-mode'>
	<view>
		<view class="government-view" @tap="tapIdcartinfo">
			<view class='government-icon'>
				<image mode='aspectFit' src='/static/images/idcart_icon.png'></image>
			</view>
			<view class="government-body">
				<view class='government_empty'>
					<text v-if="expressData.form.receiver_identity_name">{{expressData.form.receiver_identity_name}}（{{expressData.form.receiver_identity}})</text>
					<text v-else>请输入身份证姓名和号码</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'government-mode',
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
			//身份证信息框点击事件
			tapIdcartinfo(){
				this.$emit('tapIdcartinfo')
			}
		}
	}
</script>

<style>
	.government-view {
		min-height: 130rpx;
		position: relative;
		display: flex;
		margin: 14rpx 30rpx;
		align-items: center;
		border-bottom: 1px solid #d3d3d3;
		min-height: 80rpx
	}

	.government-icon {
		display: flex;
		margin-right: 25rpx;
	}

	.government-icon image {
		width: 56rpx;
		height: 74rpx;
	}

	.government-body {
		text-align: left;
		flex: 1;
		max-width: 515rpx;
	}

	.government_empty {
		font-size: 30rpx;
		color: #aaa;
	}
</style>

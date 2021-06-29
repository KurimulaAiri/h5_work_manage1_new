<template>
	<view>
		<view class="head">
			<view class="t1">6月累计消费(元)</view>
			<view class="t2">10000.00</view>
			<view class="t3"></view>
			<view class="t4">寄件运费9000元，退款1000元</view>
		</view>
		<view>
			<view class="select">
				<picker mode = selector @change="bindPickerChange" :value="index" :range="array" range-key="label">
					<view class="uni-input">
						{{array[index].label}}
						<image class="right_icon" src="../../static/images/right_icon.png"></image>
					</view>
				</picker>
			</view>
			<view class="box">
				<view class="item">
					<view class="left">
						<view>
							<image src="../../static/images/logo/logo_db.png" style="width: 64rpx; height: 64rpx;"></image>
						</view>
						<view style="margin-left: 20rpx;">
							<view class="left_t1">S20021234467895</view>
							<view class="left_t2">2021-06-29 12:00:00</view>
						</view>
					</view>
					<view class="right">
						<view class="right_t1">待揽收</view>
						<view class="right_t2">冻结15.4</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						<view>
							<image src="../../static/images/logo/logo_db.png" style="width: 64rpx; height: 64rpx;"></image>
						</view>
						<view style="margin-left: 20rpx;">
							<view class="left_t1">S20021234467895</view>
							<view class="left_t2">2021-06-29 12:00:00</view>
						</view>
					</view>
					<view class="right">
						<view class="right_t1">待揽收</view>
						<view class="right_t2">冻结15.4</view>
					</view>
				</view>
				<view class="item">
					<view class="left">
						<view>
							<image src="../../static/images/logo/logo_db.png" style="width: 64rpx; height: 64rpx;"></image>
						</view>
						<view style="margin-left: 20rpx;">
							<view class="left_t1">S20021234467895</view>
							<view class="left_t2">2021-06-29 12:00:00</view>
						</view>
					</view>
					<view class="right">
						<view class="right_t1_">退款</view>
						<view class="right_t2_">15.4</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				array: [
					{
						label: '1月',
						value: '1'
					}, {
						label: '2月',
						value: '2'
					}, {
						label: '3月',
						value: '3'
					}, {
						label: '4月',
						value: '4'
					}, {
						label: '5月',
						value: '5'
					}, {
						label: '6月',
						value: '6'
					}, {
						label: '7月',
						value: '7'
					}, {
						label: '8月',
						value: '8'
					}, {
						label: '9月',
						value: '9'
					}, {
						label: '10月',
						value: '10'
					}, {
						label: '11月',
						value: '11'
					}, {
						label: '12月',
						value: '12'
					}
				],
				index: 0
			}
		},
		methods: {
			bindPickerChange: function(e) {
				console.log('picker发送选择改变，携带值为', e.target.value);
				this.index = e.target.value;

			},
		}
	}
</script>

<style>
	page{
		background: #f4f4f4;
	}
	.head{
		width: 100%;
		height: 300rpx;
		/* border: 1px solid red; */
		background-image: url(../../static/images/9bg@2x.png);
		background-size: 100% 100%;
		background-repeat: no-repeat;
		color: #fff;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}
	.select{
		padding-left: 20rpx;
		width: 71rpx;
		height: 80rpx;
		font-size: 30rpx;
		line-height: 80rpx;
		color: #333333;
	}
	.right_icon {
		width: 15rpx;
		height: 26rpx;
		position: absolute;
		right: 0;
		top: 30rpx;
		transform: rotate(90deg);
		-ms-transform: rotate(90deg); 	/* IE 9 */
		-moz-transform: rotate(90deg); 	/* Firefox */
		-webkit-transform: rotate(90deg); /* Safari 和 Chrome */
		-o-transform: rotate(90deg); 	/* Opera */
	}
	.t1{
		font-size: 30rpx;
	}
	.t2{
		margin-top: 20rpx;
		font-size: 48rpx;
	}
	.t3{
		margin-top: 20rpx;
		width: 380rpx;
		height: 50rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		opacity: 0.1;
	}
	.t4{
		font-size: 24rpx;
		margin-top: -40rpx;
	}
	.box{
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}
	.item{
		width: 700rpx;
		height: 140rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin-bottom: 20rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.left{
		margin-left: 30rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.right{
		margin-right: 30rpx;
	}
	.left_t1{
		font-size: 30rpx;
		color: #333333;
	}
	.left_t2{
		margin-top: 26rpx;
		font-size: 24rpx;
		color: #999999;
	}
	.right_t1{
		font-size: 30rpx;
		color: #2882d8;
	}
	.right_t2{
		margin-top: 21rpx;
		font-size: 24rpx;
		color: #df1515;
	}
	.right_t1_{
		font-size: 30rpx;
		color: #999999;
	}
	.right_t2_{
		margin-top: 21rpx;
		font-size: 24rpx;
		color: #999999;
	}
</style>

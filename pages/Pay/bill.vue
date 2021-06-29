<template>
	<view>
		<view class="head">
			<view class="t1">6月累计消费(元)</view>
			<view class="t2">10000.00</view>
			<view class="t3"></view>
			<view class="t4">寄件运费9000元，退款1000元</view>
		</view>
		<view>
			<view class="select">6月</view>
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
						<view class="right_t1">待揽收</view>
						<view class="right_t2">冻结15.4</view>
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
				
			}
		},
		methods: {
			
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
		width: 71rpx;
		height: 80rpx;
		font-size: 30rpx;
		line-height: 80rpx;
		color: #333333;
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
</style>

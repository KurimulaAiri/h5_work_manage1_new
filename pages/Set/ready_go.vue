<template>
	<view>
		<image class="go" src="../../static/images/ready_go.png" mode=""></image>
		<view class="next" @click="goSelectDeliveryPoint()">
			 开始使用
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
			//寄件点选择页
			goSelectDeliveryPoint(){
				uni.navigateTo({
					url: '../express/SelectDeliveryPoint',
				})
				
			}
			
		}
	}
</script>

<style>
.go{
	width: 750rpx;
	height: 1021rpx;
}
.next{
	position: fixed;
		width: 360rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		left: 195rpx;
		bottom: 40rpx;
		text-align: center;
		line-height: 80rpx;
			font-size: 30rpx;
			color: #ffffff;
			font-weight: bold;
}

</style>

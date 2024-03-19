<template>
	<view>
		<view class="msg">目前支持支付宝钱包，请使用支付宝扫描下方二维码：</view>
		<image class="img" mode="widthFix"
			src="https://www.kuaidimao.com/data/download/dxb/image/qrZfb.jpg" style="width: 400rpx;"></image>
		<view class="msg">
			登录快递猫账号后开通钱包、开通代扣并充值，点击<text @click="goIll">查看操作说明</text>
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
			goIll() {
				let url = 'https://mp.weixin.qq.com/s/2t9RVfkXaqtfTGfE8s2wmA';
				window.location.href = url
				
			},
		}
	}
</script>

<style>
	.msg {
		line-height: 48rpx;
		color: grey;
		margin: 30rpx;
		text-align: justify;
	}

	.msg text {
		color: rgb(80, 168, 255);
	}

	.img {
		display: block;
		margin: 0 auto;
	}

	.btn_flex {
		display: flex;
		justify-content: space-evenly;
		margin-bottom: 20rpx;
		position: fixed;
		bottom: 10rpx;
		left: 50%;
		margin-left: -110rpx;
	}

	.btn_flex .btn {
		width: 220rpx;
		height: 80rpx;
		line-height: 80rpx;
		color: #fff;
		text-align: center;
		background: #50A8FF;
		border-radius: 20rpx;
	}
</style>
<template>
	<view>
		<view class="module_tit">
			充值金额
			<view class="go_record" @click="gorecord()">
				充值记录>>
			</view>
		</view>


		<!-- 充值金额模块 -->
		<view class="money_items">
			<view class="money_item" v-for="(item,index) in moneyList " :key="index">

				<view class="item_money">{{item.money}}元</view>
				<view class="item_msg" v-html="item.msg"></view>
				<view class="item_mark">{{item.mark}}</view>
			</view>

			<view class="money_item_other">
				<input class="money_input" type="text" value="" placeholder="请输入整数金额" />
			</view>

		</view>

		<!-- 充值金额模块 -->

		<view class="module_tit">
			支付方式
		</view>

		<!-- 支付方式模块 -->
		<view class="pay_way">
			<view class="icon_name">
				<text class="icon">&#xe9fb;</text>
				<text class="pay_name">微信支付</text>
			</view>
			<radio checked style="transform:scale(0.7)" color=" #2882d8" />
		</view>

		<!-- 支付方式模块 -->


		<!-- 底部 -->
		<view class="bottom-box">

			<!-- 用户服务协议 -->
			<view class="protocol_wrap">
				<text @click="isRead = !isRead" class="icon_protocol" :style='isRead?"color: #2882d8;":""'>
					{{isRead ? '&#xe9c2;' :'&#xe9c1;'}}
				</text>
				<text style="color: #2882d8;" @click="goProtocol()">《用户充值协议》</text>
			</view>
			<!-- 用户服务协议 -->
			
			<!-- 支付模块 -->
			<view class="pay_wrap">
				 <view class="money_msg">
				 	  <text class="money">50元</text>
					  <text class="msg">额外赠1元,到账<text style="color: #2882d8;">￥31</text></text>
				 </view>
				 <view class="btn_recharge">
				 	充值
				 </view>
			</view>
			
			<!-- 支付模块 -->

		</view>

		<!-- 底部 -->





	</view>
</template>

<script>
	export default {
		data() {
			return {

				moneyList: [{
						money: '30',
						msg: '额外赠1元,到账<text style="color: #2882d8;">￥31</text>',
						mark: '赠1元'
					},
					{
						money: '50',
						msg: '额外赠2元,到账<text style="color: #2882d8;">￥52</text>',
						mark: '赠2元'
					}, {
						money: '100',
						msg: '额外赠5元,到账<text style="color: #2882d8;">￥105</text>',
						mark: '赠5元'
					}, {
						money: '500',
						msg: '额外赠20元,到账<text style="color: #2882d8;">￥520</text>',
						mark: '赠20元'
					}

				],
				isRead: false, //阅读用户协议

			}
		},
		methods: {
		//去充值记录
			gorecord() {
				uni.navigateTo({
					url: './record',
				})
			},
			
			//去协议
			goProtocol(){
				uni.navigateTo({
					url: './protocol',
				})
			},
			
			
		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		font-family: '微软雅黑';
		background-color: #f4f4f4;
	}

	.module_tit {
		font-weight: bold;
		font-size: 30rpx;
		color: #333333;
		padding: 30rpx 25rpx;
		position: relative;
	}

	.go_record {
		font-size: 30rpx;
		color: #2882d8;
		font-weight: normal;
		position: absolute;
		right: 25rpx;
		top: 30rpx;
	}

	.money_items {
		width: 700rpx;
		height: 470rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin: 0 auto;
		padding: 30rpx;
		box-sizing: border-box;
	}

	.money_item {
		width: 310rpx;
		height: 140rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		border: solid 1rpx #e2e2e2;
		display: inline-block;
		margin-bottom: 20rpx;
		box-sizing: border-box;
		position: relative;
	}

	.money_item:nth-child(2n) {
		margin-left: 20rpx;
	}

	.item_money {
		font-size: 36rpx;
		color: #333333;
		font-weight: bold;
		margin: 33rpx 0 8rpx 30rpx;
	}

	.item_msg {
		font-size: 24rpx;
		color: #666666;
		margin-left: 30rpx;
	}

	.item_mark {
		width: 137rpx;
		height: 40rpx;
		background: url(../../static/images/mark_bg.png) no-repeat center;
		background-size: 100%;
		position: absolute;
		top: -1rpx;
		right: 0;
		font-size: 24rpx;
		color: #ffffff;
		text-align: center;
	}

	.money_input {
		width: 640rpx;
		height: 90rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		border: solid 1rpx #e2e2e2;
		margin: 0 auto;
		box-sizing: border-box;
		padding: 0 30rpx;
		font-size: 30rpx;
	}

	.pay_way {
		width: 700rpx;
		height: 100rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin: 0 auto;
		padding: 30rpx;
		box-sizing: border-box;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.pay_way .icon {
		font-family: iconfont;
		font-weight: 40rpx;
		color: #09BB07;
		padding-right: 16rpx;
	}

	.pay_name {
		font-size: 30rpx;
		color: #333333;
	}


	.bottom-box {
		position: fixed;
		bottom: 0;
	}

	.protocol_wrap {
		font-size: 30rpx;
		color: #2882d8;
		margin-left: 25rpx;
		display: flex;
		align-items: center;
	}

	.icon_protocol {
		font-family: iconfont;
		font-size: 38rpx;
	}
	.pay_wrap{
			width: 750rpx;
			height: 140rpx;
			background-color: #ffffff;
			padding: 0 25rpx;
			box-sizing: border-box;
			display: flex;
			justify-content: space-between;
			align-items: center;
			margin-top: 20rpx;
	}
	.money_msg .money{
			font-size: 48rpx;
			color: #2882d8;
			font-weight: bold;
			padding-right: 20rpx;
	}
	.money_msg .msg{
		font-size: 24rpx;
		color: #666666;
	}
	
	.btn_recharge{
			width: 140rpx;
			height: 80rpx;
			background-color: #2882d8;
			border-radius: 20rpx;
				font-weight: bold;
				font-size: 30rpx;
				color: #ffffff;
				text-align: center;
				line-height: 80rpx;

	}
</style>

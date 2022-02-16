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
			<view class="money_item" v-for="(item,index) in moneyList " :key="index"
			 :class="Onthis == index ? 'active' :''"
			 @click="BindChangeMoney(item,index)">

				<view class="item_money">{{item.money}}元</view>
				<view class="item_msg" v-html="item.msg" v-if="isFirst"></view>
				<view class="item_mark" v-if="isFirst">{{item.mark}}</view>
			</view>

			<view class="money_item_other">
				<input class="money_input" type="number" v-model="Inputmoney"    @blur.prevent="dpINput(Inputmoney)"   @focus='ChangeInput' placeholder="请输入大于10的整数金额" />
				<text v-if="Inputmoney != '' " class="pla_y">元</text>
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
				 	  <text class="money">{{showMoney}}元</text>
					  <text class="msg" v-html="Needitem.msg" v-if="isFirst"></text>
				 </view>
				 <view class="btn_recharge" @click="doPay()">
				 	充值
				 </view>
			</view>
			<!-- 支付模块 -->

		</view>

		<!-- 底部 -->





	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onShow: function(options) {
			this.isFirstPay()
			if(uni.getStorageSync('HavePay')){
				this.papay()
			}
		},
		data() {
			return {
				moneyList: [{
						money: '30',
						msg: '赠1元,到账<text style="color: #2882d8;">￥31</text>',
						mark: '赠1元'
					},
					{
						money: '50',
						msg: '赠2元,到账<text style="color: #2882d8;">￥52</text>',
						mark: '赠2元'
					}, {
						money: '100',
						msg: '赠5元,到账<text style="color: #2882d8;">￥105</text>',
						mark: '赠5元'
					}, {
						money: '500',
						msg: '赠20元,到账<text style="color: #2882d8;">￥520</text>',
						mark: '赠20元'
					}
				],
				isRead: true, //阅读用户协议
				Onthis:0,//选择状态
				Needitem:{},//下单需求
				showMoney:'',//下单展示价格
				Inputmoney:'',
				PayMsg:'',//充值回传信息
				isFirst:false,	//是否首次充值
				isDiscount:0,	//是否需要赠送 0 无 1 有
				

			}
		},
		methods: {
			//是否首次充值
			isFirstPay(){
					Http.post('isFirstPay').then((res) => {
						this.isFirst = res.data.data.isFirst
						this.BindChangeMoney(this.moneyList[0],0)
					})
			},
		
			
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
			//选择金额
			BindChangeMoney(item,index){
					console.log(item,index)
					  this.Onthis =  index
					  this.Needitem = item
					  this.showMoney = item.money
					  if(this.isFirst == true){
						   this.isDiscount = 1
					  }
			},
			//选择Input
			ChangeInput(){
				this.Onthis = -1
				this.isDiscount = 0
			},
			//渲染价格
			dpINput(e){
					console.log('111',e)
					if(e < 10 || !(/(^[1-9]\d*$)/.test(e)) ){
						uni.showToast({
							title: '请输入大于10的整数金额',
							icon: 'none',
						})
						this.Inputmoney = '10'
						this.showMoney = '10'
						this.Needitem = ''
					}else{
						this.showMoney = e;
						this.Needitem = ''
					}
			},
		
			//充值
			doPay(order){
				var root = this
				var para = {}
				if (!this.isRead) {
					uni.showToast({
						title: '请先同意用户服务协议',
						icon: 'none',
					})
					return;
				}
				if(order){
					para.order_no = order
				}else{
					para.price =root.showMoney
				}
				para.isDiscount = root.isDiscount
				//清楚上一单状态
				uni.removeStorageSync('HavePay')
				uni.removeStorageSync('Payorder')
				Http.post('initPay', para).then((res) => {
					root.PayMsg =  res.data.data
					console.log(root.PayMsg)
					window.location.href = root.PayMsg.url
					uni.setStorageSync('HavePay',true)
					uni.setStorageSync('Payorder',root.PayMsg.order_no)	
				})
				
				
			},
			
			// 判断是否充值了
				papay(){
					var root = this
					uni.showModal({
						title: '温馨提示',
						content: '请确认微信支付是否完成，如遇到问题可重新支付',
						confirmText: '支付完成',
						cancelText:'重新支付',
						success: function(res) {
							if (res.confirm) {
								console.log('用户点击确定');	
								root.getpayResult() //获取支付结果 
							} else if (res.cancel) {
								console.log('用户点击取消');
								root.isRead = true
								root.doPay(uni.getStorageSync('Payorder'))
							}
						}
					});
				},
				
				
				//获取支付结果  	订购状态，0:未付款；1已付款；2付款失败 3订单关闭
				getpayResult(){
						Http.post('payResult',{
							order_no:uni.getStorageSync('Payorder')
						}).then((res) => {
							if(res.data.data.status == 1){
								uni.removeStorageSync('HavePay')
								uni.removeStorageSync('Payorder')
								uni.redirectTo({
									url: './Pay',
								})
							}else{
								uni.showToast({
									title: '充值状态异常，请联系客服处理',
									icon: 'none',
								})
							}
							
							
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
	.active{
		border: solid 1rpx #2882d8;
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
		position: absolute;
		bottom: 0;
		width: 100%;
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
			width: 100%;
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
	.money_item_other{
		position: relative;
	}
	.money_item_other .pla_y{
		position: absolute;
		right: 20rpx;
		top: 20rpx;
		font-size: 18px;
		color: #333333;
		font-weight: bold;
	}
</style>

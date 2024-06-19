<template>
	<view class="pay_page">
		<!-- 信息展示 -->
		<view class="pay_top">

			<view class="pay_balance">
				<view class="pay_tit">总余额(元)</view>
				<view class="pay_money">{{balance}}</view>
			</view>
			<view class="pay_msg">
				<view class="pay_item">
					 <view class="pay_item_tit">
					 	当前可用余额(元)
					 </view>
					 <view class="pay_item_money">
					{{(balance - frozen_amount).toFixed(2) }}
					 </view>
				</view>
				<view class="pay_item">
					 <view class="pay_item_tit">
					 	已冻结(元)
					 </view>
					 <view class="pay_item_money">
					{{frozen_amount}}
					 </view>
				</view>
				
			</view>
		</view>




		<!-- 页面跳转 -->
		<view class="from">
			<view class="form-cell" @click="goPay_details()">
				<text class="form_cell_icon">&#xe9f9;</text>
				充值
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
			<view class="form-cell"  @click="goBill()">
				<text class="form_cell_icon">&#xe9fa;</text>
				账单<text class="annotation">(仅显示在线支付费用账单)</text>
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
		</view>





	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';


	export default {
		onLoad: function(options) {
		console.log(options)	
		},
		
		onShow: function(options) {
			this.showOperating_1 = uni.getStorageSync('showOperating_1') //不再提醒
		
			if (uni.getStorageSync('is_ent') == true) {
				this.is_ent = true
				this.getCompany() //获取公司名称
			} else {
				this.is_ent = false
				this.getCompany() //获取公司名称
			}
		
		
		
		},
		data() {
			return {
					is_ent: '', //是不是企业版
				balance:'',//总额
				frozen_amount:''//冻结
			}
		},

		methods: {

	//去充值详情
			goPay_details() {
				uni.navigateTo({
					url: './Pay_details',
				})
			},
				//去账单
			goBill() {
				uni.navigateTo({
					url: './bill',
				})
			},
			//获取公司信息
			getCompany() {
				var root = this;
				let url = ''
				if (this.is_ent == true) {
					url = 'ent_get_company_info' //企业
				} else {
					url = 'company_info' //通用
				}
				Http.get(url).then((res) => {
					let companyinfo = res.data.data;
					if (companyinfo != null && companyinfo != '') {
						root.balance = companyinfo.balance
						root.frozen_amount = companyinfo.frozen_amount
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
		overflow-x: hidden;
	}

	.pay_top {
		width: 100%;
		height: 300rpx;
		background: url(../../static/images/pay_bg.png) no-repeat center;
		background-size: 100%;
		margin-bottom: 120rpx;
		position: relative;
	}

	.pay_balance {
		width: 750rpx;
		text-align: center;
		position: absolute;
		top: 78rpx;
	}

	.pay_tit {
		font-size: 30rpx;
		color: #ffffff;
		margin-bottom: 4rpx;
	}

	.pay_money {
		font-size: 48rpx;
		color: #ffffff;
		font-weight: bold;
	}

	.pay_msg {
		width: 700rpx;
		height: 160rpx;
		background-color: #ffffff;
		box-shadow: 0px 10rpx 10rpx 0rpx rgba(2, 59, 114, 0.1);
		border-radius: 20rpx;
		margin: 0 auto;
		box-sizing: border-box;
		padding: 45rpx 75rpx;
		position: relative;
		top: 220rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.pay_item{
		text-align: center;
	}
.pay_item_tit{
		font-size: 26rpx;
		color: #999999;
		margin-bottom: 4rpx;
}

.pay_item_money{
		font-size: 36rpx;
		color: #333333;
		font-weight: bold;
}



	.from {
		width: 750rpx;
		height: auto;
		background-color: #ffffff;
		padding: 0 45rpx;
		box-sizing: border-box;
	}

	.form-cell {
		height: 88rpx;
		line-height: 88rpx;
		border-bottom: 1px solid #e2e2e2;
		font-size: 32rpx;
		color: #333333;
		position: relative;


	}

	.form-cell:last-child {
		border-bottom: none
	}

	.form_cell_icon {
		vertical-align: top;
		padding-right: 20rpx;
		font-size: 38rpx;
		font-family: iconfont;
		color: #2882d8;
	}

	.right_icon {
		width: 15rpx;
		height: 26rpx;
		position: absolute;
		right: 0;
		top: 30rpx;

	}
	.annotation{
		font-size: 24rpx;
			color: #999999;
	}
</style>

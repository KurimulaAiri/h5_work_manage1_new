<template>
	<view>
		<view class="tit" v-if="!webRegister">优惠寄：在线支付运费，由公司管理员统一充值，员工下单寄件时预先从账户余额中冻结运费，快递员揽件成功后扣除实际运费</view>
		<!-- <view class="tit">优惠寄处于内测阶段,如需体验请联系客服：<a href='tel:0592-5735632'>0592-5735632</a></view> -->
		<view class="tit" v-if="webRegister">优惠寄：在线支付运费，需开通支付宝钱包，预先充值，即下单寄件时预先从账户余额中冻结运费，快递员揽件成功后扣除实际运费</view>

		<view class="exp_box" style="margin-bottom: 80rpx;">
			<view class="exp_tit">
				<text class="icon">&#xe9f6;</text>支持<text class="bold">在线支付</text>的快递公司
			</view>
			<view class="exp_items">
				<view class="exp_item">
					<image class="img"
						src="https://qiniu.kuaidimao.com/data/upload/8ab51919cceac7386167c0b02c7ec12dWPS图片(1).png"
						mode=""></image>
					<view class="name">丹鸟直送</view>
				</view>
				<view class="exp_item">
					<image class="img"
						src="https://qiniu.kuaidimao.top/data/upload/55a586353803542a54e4cdde94732220logo_ZTO.png"
						mode=""></image>
					<view class="name">中通</view>
				</view>
				<view class="exp_item">
					<image class="img"
						src="https://qiniu.kuaidimao.top/data/upload/6a6f373cf2ba732ca41889d57a4f64fflogo_yt.png"
						mode=""></image>
					<view class="name">圆通</view>
				</view>
				<view class="exp_item">
					<image class="img"
						src="https://qiniu.kuaidimao.top/data/upload/5f7e1f56ac391c8ce8947bb5ee784916logo_db.png"
						mode=""></image>
					<view class="name">德邦快递</view>
				</view>
			</view>
		</view>

		<view class="exp_box">
			<view class="exp_tit">
				<text class="icon">&#xe9f7;</text>支持<text class="bold">线下支付</text>的快递公司
			</view>
			<view class="exp_items exp_items2">
				<view class="exp_item">
					<image class="img" src="../../static/images/logo/logo_sf.png" mode=""></image>
					<view class="name">顺丰速运</view>
				</view>
				<view class="exp_item">
					<image class="img" src="../../static/images/logo/logo_jd.png" mode=""></image>
					<view class="name">京东快递</view>
				</view>
				<view class="exp_item">
					<image class="img" src="../../static/images/logo/logo_db.png" mode=""></image>
					<view class="name">德邦快递</view>
				</view>
			</view>
		</view>


		<!-- 下一步 -->
		<view class="next" @click="goNext()" v-if="!webRegister">
			下一步
		</view>
		<!-- 下一步 -->
		<view class="btn_flex" v-if="webRegister">
			<view class="btn btn-b" @click="goOpenWallet()">
				开通钱包
			</view>
			<view class="btn" @click="goNext()">
				下一步
			</view>
		</view>







	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onLoad: function(options) {
			if (options.source == 'webRegister') {
				this.webRegister = true
			}
			//获取分享寄件参数
			this.getSetData()
		},

		data() {
			return {
				webRegister: true,
				SetData: '', //分享寄件中设置的参数 获取id
			}
		},
		methods: {
			goOpenWallet() {
				uni.navigateTo({
					url: './openWallet'
				})

			},
			goNext() {
				//是在为只显示优惠寄
				this.SetMonth_select()
				let type = this.webRegister ? '1' : '0'
				uni.setStorageSync('isMouth_code', 1); //优惠寄账号进入， 用于弹出信息
				uni.navigateTo({
					url: './ready_go?type=' + type //type==1来自注册跳转
				})
			},

			//获取分享寄件中设置的参数
			getSetData() {

				Http.get('wxa_pic').then((res) => {
					if (res.data.success) {
						this.SetData = res.data.data
					}
				}).catch(() => {

				});
			},

			//设置 month_select   0  两个都显示   1 月结   2优惠寄   为 2 只显示优惠寄
			SetMonth_select() {
				Http.put('wxa_pic', {
					id: this.SetData.id,
					month_select: 2,
				}).then((res) => {
					if (res.data.success) {}
				}).catch(() => {

				});
			},
		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		font-family: '微软雅黑';
		background-color: #FFFFFF;
	}

	.tit {
		width: 750rpx;
		background: rgba(40, 130, 216, 0.1);
		font-size: 24rpx;
		color: #2882d8;
		line-height: 30rpx;
		text-align: left;
		padding: 20rpx 40rpx;
		box-sizing: border-box;
	}

	.tit a {
		color: #2882d8;
		text-decoration: none;
	}

	.next {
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

	.exp_box {
		margin: 40rpx 25rpx;
		width: 700rpx;
	}

	.exp_tit {
		font-size: 32rpx;
		color: #333333;
		text-align: center;
		font-weight: bold;
		position: relative;
	}

	.exp_tit .icon {
		font-family: iconfont;
		font-size: 38rpx;
		color: #2882d8;
		padding-right: 10rpx;
	}

	.exp_tit .bold {
		font-size: 38rpx;
		color: #2882d8;
	}

	.exp_tit::after {
		display: block;
		width: 130rpx;
		border-top: 2rpx dotted #2882d8;
		;
		content: "";
		position: absolute;
		left: 0;
		top: 25rpx;
	}

	.exp_tit::before {
		display: block;
		width: 130rpx;
		border-top: 2rpx dotted #2882d8;
		;
		content: "";
		position: absolute;
		right: 0;
		top: 25rpx;
	}

	.exp_items {
		margin: 30rpx 0;
		display: flex;
		justify-content: space-between;
		flex-wrap: wrap;
	}

	.exp_item {
		width: 220rpx;
		height: 160rpx;
		background-color: #f4f4f4;
		border-radius: 20rpx;
		text-align: center;
		margin-bottom: 10rpx;
	}

	.exp_item .img {
		width: 64rpx;
		height: 64rpx;
		margin-top: 24rpx;
	}

	.exp_item .name {
		font-size: 30rpx;
		color: #333333;
		font-weight: bold;
	}

	.exp_items2 {
		justify-content: space-between;
	}

	.nc {
		color: #2882d8;
		margin-top: 30rpx;

	}

	.btn_flex {
		display: flex;
		justify-content: space-evenly;
		width: 750rpx;
		position: fixed;
		bottom: 40rpx;

	}

	.btn_flex .btn {
		width: 220rpx;
		height: 80rpx;
		line-height: 80rpx;
		color: #fff;
		text-align: center;
		background: #2882d8;
		border-radius: 20rpx;
		margin: 0 70rpx;
	}

	.btn_flex .btn-b {
		background: rgba(77, 100, 132, 1);
		color: #fff;
	}
</style>
<template>
	<view>
		<view class="set_bg"></view>
		<!-- 去月结 -->
		<view class="set_item " style="margin-top: -110rpx;" @click="get_probation('mouth')">
			<image class="set_item_img" src="../../static/images/setl_icon1.png" mode=""></image>
			<view class="set_msg">
				<view class="tit">
					自有月结-电子面单
				</view>
				<view class="msg">
					和快递公司签订月结协议，可通过绑定月结账号下单
				</view>
			</view>
			<view class="goUrl">
				→
			</view>
		</view>
		<!-- 去月结 -->


		<!-- 无月结 -->
		<view class="set_item " @click="get_probation('no')">
			<image class="set_item_img" src="../../static/images/setl_icon2.png" mode=""></image>
			<view class="set_msg">
				<view class="tit">
					优惠寄-单单扣
				</view>
				<view class="msg">
					在线支付运费，公司账户预先充值，寄件享受折扣
				</view>
			</view>
			<view class="goUrl">
				→
			</view>
		</view>
		<!-- 无月结 -->
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		data() {
			return {
				isHave: false, //是否已经试用过
			}
		},
		onLoad: function(options) {
			//移动端注册跳转过来的
			if (options.puuid) {
				this.isHave = true
				Http.get('get_token', {
					p_uuid: options.puuid,
				}).then((res) => {
					if (res.data.success) {
						uni.setStorageSync('kdm_qyb_token', res.data.data.token);
					}
				})
			} else {
				//获取选择套餐结果
				this.get_select_result()
			}

		},


		methods: {
			// goUrl(str){
			// 	if( str == 'mouth'){
			// 		uni.navigateTo({
			// 			url: './express_set',
			// 		})
			// 	}else{
			// 		uni.navigateTo({
			// 			url: './No_month',
			// 		})
			// 	}
			// },

			//获取选择套餐结果
			get_select_result() {
				Http.get('get_select_result').then((res) => {
					if (res.data.success) {
						if (res.data.data.pay_type_flag == 1) { //1：有月结 2 无月结
							uni.navigateTo({
								url: './express_set',
							})
						}
						if (res.data.data.pay_type_flag == 2) { //1：有月结 2 无月结
							uni.navigateTo({
								url: './No_month',
							})
						}
					}
				}).catch(() => {

				});
			},



			//（点击分配套餐）
			get_probation(str) {
				let root = this;
				if (this.isHave) {
					if (str == 'mouth') {
						uni.navigateTo({
							url: './express_set?source=webRegister',
						})
					} else {
						uni.navigateTo({
							url: './No_month?source=webRegister',
						})
					}
					return
				}
				Http.post('probation', {
					openid: uni.getStorageSync('openid'),
					is_nomonth: str == 'mouth' ? '0' : '1', //是否无月结 1 是 0 否
				}).then((res) => {
					if (res.data.success) {
						console.log('正确信息', res.data.message);
						uni.setStorageSync('userInfo', res.data.data)
						if (str == 'mouth') {
							uni.navigateTo({
								url: './express_set',
							})
						} else {
							uni.navigateTo({
								url: './No_month',
							})
						}

					} else {
						console.log('错误信息', res.data.message);
						uni.showModal({
							title: '提示',
							content: res.data.message,
							confirmText: '确定',
							success: function(res) {
								if (res.confirm) {
									console.log('用户点击确定');
								} else if (res.cancel) {
									console.log('用户点击取消');
								}
							}
						})

					}
				})

			}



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

	.set_bg {
		width: 750rpx;
		height: 300rpx;
		background: url(../../static/images/setl_bg.png) no-repeat center;
		background-size: 100%;

	}

	.set_item {
		width: 700rpx;
		height: 220rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin: 0 auto;
		margin-bottom: 20rpx;
		padding: 50rpx 40rpx;
		box-sizing: border-box;
		display: flex;
		justify-content: space-around;
		align-items: center;
	}

	.set_item_img {
		width: 120rpx;
		height: 120rpx;
	}

	.set_msg {
		width: 359rpx;

	}

	.set_msg .tit {
		font-size: 36rpx;
		color: #333333;
		font-weight: bold;
		line-height: 36rpx;
		margin-bottom: 20rpx;
	}

	.set_msg .msg {
		font-size: 24rpx;
		line-height: 30rpx;
		color: #666666;
	}

	.goUrl {
		width: 46rpx;
		height: 46rpx;
		background-color: #2882d8;
		border-radius: 50%;
		color: #FFFFFF;
		text-align: center;
		line-height: 46rpx;
		font-size: 30rpx;

	}
</style>
/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/04/10
* @Description:邮寄码
*/
<template>
	<view>
		<view class='header'>
			<view class='code'>邮寄码:{{mail_info.order_code}}</view>
			<view class='goHome' @click='goHome()'>&#xe613;</view>
		</view>
		<!-- 寄件人信息 -->
		<view class='m-table'>
			<view class='m-table-left sender-icon'>&#xe65d;</view>
			<view class='m-table-right'>
				<view class='m-row'>
					<text class='m-row-name'>{{mail_info.sender_name}}</text>
					<text class='m-row-mobile'>{{mail_info.sender_mobile}}</text>
				</view>
				<view class='m-row'>
					<text class='m-row-region'>{{mail_info.sender_province_name}}</text>
					<text class='m-row-region'>{{mail_info.sender_city_name}}</text>
					<text class='m-row-region'>{{mail_info.sender_exp_area_name}}</text>
				</view>
			</view>
		</view>
		<!-- 收件人信息 -->
		<view class='m-table'>
			<view class='m-table-left receiver-icon'>&#xe65d;</view>
			<view class='m-table-right'>
				<view class='m-row'>
					<text class='m-row-name'>{{mail_info.receiver_name}}</text>
					<text class='m-row-mobile'>{{mail_info.receiver_mobile}}</text>
				</view>
				<view class='m-row'>
					<text class='m-row-region'>{{mail_info.receiver_province_name}}</text>
					<text class='m-row-region'>{{mail_info.receiver_city_name}}</text>
					<text class='m-row-region'>{{mail_info.receiver_exp_area_name}}</text>
				</view>
			</view>
		</view>
		<!-- 其它信息 -->
		<view class='other'>
			<view class='other-row'>
				<view class='other-row-left star'>&#xecfd;</view>
				<view class='other-row-right'>
					<view>重量： {{mail_info.eps_weight}} kg</view>
					<view>保价金额： {{mail_info.insured_value}} ￥</view>
				</view>
			</view>
			<view class='other-row'>
				<view class='other-row-left'></view>
				<view class='other-row-right'>
					<view>物品类型： {{mail_info.goods_name}}</view>
				</view>
			</view>
			<view class='other-row'>
				<view class='other-row-left'></view>
				<view class='other-row-right'>
					<view>寄件留言： {{mail_info.eps_remark}}</view>
				</view>
			</view>
			<view class='other-row'>
				<view class='other-row-left liuyan'>&#xe626;</view>
				<view class='other-row-right'>
					<view>给小哥留言： {{mail_info.courier_message}}</view>
				</view>
			</view>
		</view>
		<view class='operation'>
			<view class='edit' @click='edit()'><text class='iconfont'>&#xe609;</text>编辑</view>
		</view>
		<view class='tishi'>
			下单成功，请等待小哥上门揽件哦~
		</view>
		<view class='saoma_wrap'>
			<view class='saoma' @click='saoma()'><text class='scan-icon'>&#xe899;</text>扫一扫二维码 继续下单</view>
		</view>
		<view class='bottom'>
			<bottom-producer color="#ccc" textBgColor="#eee" :version="version"></bottom-producer>
		</view>
	</view>
</template>

<script>
	import Http from '../../../static/utils/http.js'
	import bottomProducer from '../../../compomets/bottom-producer/bottom-producer.vue'; 
	export default {
		components: {
			bottomProducer
		},
		onShow:function(){
			this.version = getApp().globalData.version
		},
		onLoad: function() {
			var root = this;
			Http.get('customer_stamp_order', {
				'openid': uni.getStorageSync('openid'),
				'order_code': uni.getStorageSync('code'),
				'status': 3
			}).then(
				(res) => {
					if (res.data.success) {
						let data = res.data.data;
						data.code = uni.getStorageSync('code');
						this.mail_info = data
					} else {
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				})
		},
		data() {
			return {
				mail_info: '',
				version:''
			}
		},
		methods: {
			//扫一扫二维码 继续下单
			saoma() {
				uni.scanCode({
					success: (res) => {
						var url = res.result.split('?')[0];
						if (url == 'https://www.kuaidimao.top/mp/stamp') {
							var query = res.result.split('?')[1];
							if (query) {
								var queryArr = query.split('&');
								var queryInfo = {};
								for (let i = 0; i < queryArr.length; i++) {
									queryInfo[queryArr[i].split('=')[0]] = queryArr[i].split('=')[1];
									uni.setStorageSync(queryArr[i].split('=')[0], queryArr[i].split('=')[1]);
								}
								if (uni.getStorageSync('code') != '') {
									uni.redirectTo({
										url: '../stamp',
									})
								} else {
									uni.showModal({
										title: '提示',
										content: '二维码出错',
									})
								}
							} else {
								uni.showModal({
									title: '提示',
									content: '二维码出错',
								})
							}
						} else {
							uni.showModal({
								title: '提示',
								content: '二维码出错',
							})
						}
					}
				})
			},
			//跳转到首页  
			goHome() {
				uni.showModal({
					title: '提示',
					content: '是否想要跳到首页',
					success: function(res) {
						if (res.confirm) {
							uni.redirectTo({
								url: '../../storeInfo/storeInfo'
							})
						} else if (res.cancel) {
							console.log('用户点击取消')
						}
					}
				})
			},
			//编辑
			edit() {
				var root = this;
				uni.showModal({
					title: '提示',
					content: '您确定要修改信息',
					success: function(res) {
						if (res.confirm) {
							uni.setStorageSync('edit', 1);
							uni.redirectTo({
								url: '../stamp',
							})
						} else if (res.cancel) {
							console.log('用户点击取消')
						}
					}
				})
			}
		}
	}
</script>

<style>
	Page {
		width: 100%;
		height: 100%;
		font-size: 14px;
		color: #666;
		background: #eee
	}

	.header {
		position: relative;
		width: 100%;
		line-height: 38px;
		background: white;
		margin-bottom: 10px;
	}

	.code {
		text-align: center;
	}

	.goHome {
		font-family: iconfont;
		position: absolute;
		width: 30px;
		right: 0;
		top: 0;
		color: #999;
	}

	.m-table {
		display: flex;
		width: calc(100% - 20px);
		background: white;
		padding: 10px;
		line-height: 20px;
		border-bottom: 1px solid #ccc;
	}

	.m-table-left {
		width: 38px;
		font-size: 24px;
		display: flex;
		align-items: center;
	}

	.m-table-right {
		width: calc(100% - 20px);
	}

	.sender-icon {
		font-family: iconfont;
		color: #4fae50;
	}

	.receiver-icon {
		font-family: iconfont;
		color: #fe2423;
	}

	.m-row-name {
		margin-right: 14px;
	}

	.m-row-mobile {
		color: #6789ac;
	}

	.m-row-region {
		display: inline-block;
		height: 14px;
		line-height: 14px;
		font-size: 10px;
		color: #777;
		border-radius: 4px;
		background: #f1f1f1;
		margin-right: 10px;
		padding: 2px;
	}
	
	.scan-icon{
		font-family: iconfont;
		color: #FF0000;
	}

	.other {
		width: calc(100% - 20px);
		background: white;
		padding: 10px;
		line-height: 20px;
		border-bottom: 1px solid #ccc;
		font-size: 12px;
	}

	.other-row {
		display: flex;
	}

	.other-row-left {
		width: 38px;
		font-size: 24px;
	}

	.other-row-right {
		width: calc(100% - 38px);
		display: flex;
		justify-content: space-between;
	}

	.star {
		font-family: iconfont;
		font-size: 19px;
		color: #fdc109;
	}

	.liuyan {
		font-family: iconfont;
		font-size: 19px;
		color: #2882d8;
	}

	.region-icon {
		font-size: 12px;
	}

	.operation {
		display: flex;
		flex-direction: row-reverse;
		height: 28px;
		line-height: 28px;
		padding: 0 10px;
		background: white;
		font-size: 14px;
	}

	.edit .iconfont {
		color: #2882d8;
		margin-right: 8px;
	}

	.tishi {
		width: 100%;
		text-align: center;
		margin: 50px 0;
	}

	.tishi .iconfont {
		font-size: 20px;
		color: #419d30;
		top: 2px;
		margin-right: 8px;
	}

	.saoma_wrap {
		width: 100%;
		text-align: center;
	}

	.saoma {
		display: inline-block;
		width: 290px;
		height: 36px;
		line-height: 36px;
		text-align: center;
		background: white;
		border-radius: 7px;
	}

	.saoma_wrap .iconfont {
		color: red;
		margin-right: 10px;
	}

	.bottom {
		margin-top: 40px;
	}
</style>

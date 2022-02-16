<template>
	<view>
		<view class="Package_msg">
			<image class="edition_img" :src="versionImage" mode=""></image>

			<!-- 	<view class="Package_time">
				{{version.expired_msg}}
			</view> -->
			<view class="Package_time" v-if="expire == false ">
			  {{version.expired_time}}
			</view>
			<view class="Package_time" v-else>
				套餐已到期
			</view>
			<view class="Package_txt" v-if="expire == false">
				请前往企业微信管理后台查看套餐详情和付费购买
			</view>
			<view class="Package_txt" v-else>
				套餐已到期，请前往企业微信管理后台付费购买
			</view>
			<view class="Package_go">
				请登录企业微信管理后台购买
			</view>
		</view>


		<!-- 更多设置操作说明	 -->

		<view class="Operating" v-if="showOperating_2">
			<view class="tit">
				操作说明
				<view class="no_reminders" @tap="dono_reminders()">
					本次不再提醒
				</view>
			</view>

			<view class="Operating_items">
				<view class="Operating_item">
					<image class="Operating_item_img" src="../../static/images/Operating1.png" mode=""></image>
					<view class="Operating_item_msg">登录企业微信管理后台</view>
				</view>
				<view class="Operating_item">
					<image class="Operating_item_img" src="../../static/images/Operating2.png" mode=""></image>
					<!-- 企业版 -->
					<view v-if="is_ent" class="Operating_item_msg">快递猫企业版应用>业务设置>前往服务商后台</view>
					<!-- 通用版 -->
					<view v-else class="Operating_item_msg">快递猫通用版应用》业务设置》前往服务商后台</view>
				</view>
				<!-- 企业版 -->
				<view class="Operating_item" v-if="is_ent">
					<image class="Operating_item_img" src="../../static/images/Operating3-1.png" mode=""></image>
					<view class="Operating_item_msg">进入快递猫企业版服务商城购买套餐</view>
				</view>
				<!-- 通用版 -->
				<view class="Operating_item" v-else>
					<image class="Operating_item_img" src="../../static/images/Operating3-2.png" mode=""></image>
					<view class="Operating_item_msg">进入快递猫通用版购买套餐</view>
				</view>
			</view>

			<view class="copy">
				<view class="copy_url">或登录{{copyMsg}}</view>
				<image @tap="copy()" class="copy_btn" src="../../static/images/copy_but.png" mode=""></image>
			</view>

		</view>

	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	import h5Copy from '../../static/junyi-h5-copy/junyi-h5-copy.js';

	export default {
		data() {
			return {
				showOperating_2: true, //提示
				version: '', //版本信息
				versionImage: '', //版本LOGO
				is_ent: '', //是不是企业版
				copyMsg: ' ', //复制的信息
				expire: true, //到期
			}
		},
		onLoad: function(options) {
			this.showOperating_2 = uni.getStorageSync('showOperating_2')
			if(options.token){
				document.querySelector('.uni-page-head-hd').style.display = 'none'  
				uni.setStorageSync('kdm_qyb_token', options.token);
				uni.setStorageSync('is_ent', options.is_ent == 0 ? false : true);
			}
			if (uni.getStorageSync('is_ent') == true) {
				this.is_ent = true
				this.getEnt_Version() //获取版本信息--企业
				this.copyMsg = 'https://www.kuaidimao.com/business'
			} else {
				this.is_ent = false
				this.getCur_Version() //获取版本信息--通用
				this.copyMsg = 'https://www.kuaidimao.com/webstore'
			}
		},
		methods: {
			//获取版本信息--企业
			getEnt_Version() {
				Http.get('ent_version').then((res) => {
					if (res.data.success) {
						this.version = res.data.data;

						if (this.version.status == 4) { //企业版 4到期
							this.expire = true 
						} else {
							this.expire = false
						}

						if (this.expire == true) {
							this.versionImage = require('../../static/images/experience_bg.png')
						} else {
							this.versionImage = this.version.ownerEdition.image
						}
						this.version.expired_time = '到期时间：' +  this.version.expired_time
						

					}
				}).catch(() => {})
			},


			//获取版本信息--通用
			getCur_Version() {
				Http.get("is_experience", {})
					.then((res) => {
						if (res.data.success) {
							this.version = res.data.data;
							if (this.version.ed_id == 4) {
								this.versionImage = require('../../static/images/versionImage_4.png')
								this.version.expired_time = '到期时间：' +  this.version.expired_time
							} else {
								this.versionImage = require('../../static/images/versionImage_1.png')
							}
							this.expire = false
							// if (this.version.is_experience == true) {
							// 	this.versionImage = require('../../static/images/experience_bg.png')
							// }


						}
					}).catch(() => {});
			},
			//本次不再提醒
			dono_reminders() {
				this.showOperating_2 = false
				uni.setStorageSync('showOperating_2', false); //设置提示--管理员页面	
			},
			//复制信息
			copy() {
				let content = this.copyMsg // 复制内容，必须字符串，数字需要转换为字符串
				const result = h5Copy(content)
				if (result === false) {
					uni.showToast({
						title: '不支持复制',
					})
				} else {
					uni.showToast({
						title: '复制成功',
						icon: 'none'
					})
				}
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
		overflow-x: hidden;
	}

	.Package_msg {
		width: 700rpx;
		height: 542rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin: 30rpx auto;
		text-align: center;
	}

	.edition_img {
		width: 200rpx;
		height: 180rpx;
		margin-top: 70rpx;
		margin-bottom: 35rpx;
	}

	.Package_time {
		font-weight: bold;
		font-size: 34rpx;
		line-height: 34rpx;
		color: #333333;
		margin-bottom: 35rpx;
	}

	.Package_txt {
		font-size: 26rpx;
		line-height: 26rpx;
		color: #666666;
		margin-bottom: 50rpx;
	}

	.Package_go {
		width: 420rpx;
		height: 60rpx;
		background: rgba(40, 130, 216, 0.1);
		text-align: center;
		border-radius: 10rpx;
		font-size: 24rpx;
		font-weight: normal;
		font-stretch: normal;
		line-height: 60rpx;
		color: #2882d8;
		margin: 0 auto;
	}

	.Operating {
		width: 700rpx;
		height: auto;
		background-color: #ffffff;
		border-radius: 20rpx;
		position: absolute;
		bottom: 30rpx;
		left: 25rpx;
		padding: 0 20rpx;
		box-sizing: border-box;

	}

	.Operating .tit {
		font-size: 32rpx;
		font-weight: bold;
		line-height: 32rpx;
		color: #333333;
		padding: 40rpx 0;

	}

	.no_reminders {
		float: right;
		font-size: 26rpx;
		line-height: 36rpx;
		font-weight: normal;
		color: #2882d8;
	}

	.Operating_items {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		overflow-x: hidden;
	}

	.Operating_item {
		width: 180rpx;
		position: relative;
		display: inline-block;

	}

	.Operating_item_img {
		width: 200rpx;
		height: 200rpx;
	}

	.Operating_item_msg {
		width: 180rpx;
		font-size: 24rpx;
		line-height: 36rpx;
		color: #666666;
		margin: 0 auto;
		text-align: center;
		margin-top: 10rpx;
	}

	.copy {
		margin-top: 30rpx;
		margin-bottom: 30rpx;
	}

	.copy_url {
		width: 580rpx;
		height: 60rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		border: solid 1rpx #cccccc;
		font-size: 24rpx;
		color: #666666;
		padding: 10rpx 20rpx;
		box-sizing: border-box;
		display: inline-block;
	}

	.copy_btn {
		width: 60rpx;
		height: 60rpx;
		display: inline-block;
		vertical-align: text-top;
		padding-left: 20rpx;
	}
</style>

<template>
	<view>
		<view v-if="type == 0">
			<image class="go" src="../../static/images/ready_go.png" mode=""></image>
			<view class="next" @click="goSelectDeliveryPoint()">
				开始使用
			</view>
		</view>
		<view v-if="type == 1" style="padding-bottom: 200rpx;">
			<view class="warp_stit">如何寄件</view>
			<view class="warp" v-for="(item,i) in Info" :key="i">
				<view class="warp_tit">{{item.tit}}</view>
				<img class="warp_img" :src="item.img" />
				<view>{{item.msg}}</view>
			</view>
			<view class="next" @click="goApplet()" v-if="envjudge() !== 'wx'">
				立即寄件
			</view>
		</view>
		<canvas canvas-id="qrcode" :style="{width: `${qrcodeSize}px`, height: `${qrcodeSize}px`}"
			style="opacity: 0;position: fixed;z-index: -99;top: 0;" />
	</view>
</template>

<script>
import Http from '../../static/utils/http.js';
	import uQRCode from '../../static/utils/uqrcode.js'
	export default {
		data() {
			return {
				type: 1, //type==1来自注册跳转
				Info: [{
					tit: '1.扫码进入快递猫寄件助手',
					img: '',
					msg: '扫码二维码进入快递猫寄件助手，开始下单操作。',
				}, {
					tit: '2.填写寄件信息',
					img: require('../../static/images/ready_go2.png'),
					msg: '在寄件页完善订单信息，点击【提交】',
				}],
				// 二维码尺寸
				qrcodeSize: 400,
				scene: '', //PUUID
			}
		},
		onLoad: function(options) {
			if (options.type) {
				this.type = options.type
			}
			if (this.type == 1) {
				uni.showLoading({
					title: '加载中',
					mask: true
				})
				this.make();
			}

		},
		methods: {
			envjudge() {
				var isWx = /micromessenger/i.test(navigator.userAgent) // 是否微信
				var isComWx = /wxwork/i.test(navigator.userAgent) // 是否企业微信
				if (isComWx) {
					//企业微信
					return 'com-wx'
				} else if (isWx) {
					// 微信
					return 'wx'
				} else {
					return 'other'
				}
			},
			make() {
				Http.get('wxa_pic').then((res) => {
					if (res.data.success) {
						this.scene = res.data.data.p_uuid
						uQRCode.make({
							canvasId: 'qrcode',
							text: res.data.data.app_parameter,
							size: this.qrcodeSize,
							margin: 10,
							success: res => {
								this.Info[0].img = res
							},
							complete: () => {
								uni.hideLoading()
							}
						})
					}
				}).catch(() => {

				});

			},
			goApplet() {
				// if (this.envjudge() == 'other') {
				// 	uni.showToast({
				// 		title: '当前环境为微信浏览器，请直接扫码进入。',
				// 		icon:'none',
				// 	})
				// } else {
					// weixin://dl/business/?appid=*APPID*&path=*PATH*&query=*QUERY*&env_version=*ENV_VERSION* +'&env_version=develop'
					let url = 'weixin://dl/business/?appid=wx2ff58097ce217f16&path=pages/express/express&query=scene=' +
						this
						.scene
					location.href = url
				// }

			},

			//寄件点选择页
			goSelectDeliveryPoint() {
				window.location.href = uni.getStorageSync('domain') + `/h5_work_manage1?openid=${uni.getStorageSync('openid')}&is_admin=${uni.getStorageSync(
				'is_admin'
			)}&state=${uni.getStorageSync('sceneFirst')}`;

			}

		}
	}
</script>

<style>
	page {
		background-color: #f4f7fb;
	}

	.go {
		width: 750rpx;
		height: 1021rpx;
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

	.warp_stit {
		margin: 20rpx;
		font-size: 18px;
		font-weight: bold;
		color: #2882d8;
	}

	.warp {
		width: 690rpx;
		border-radius: 20rpx;
		margin: 0 auto;
		margin-top: 20rpx;
		background: #ffffff;
		box-shadow: 0px 10px 10px 0px rgba(226, 226, 226, 0.2);
		padding: 30rpx 20rpx;
		margin-top: 40rpx;
		font-size: 28rpx;
		color: #282c32;
	}

	.warp_tit {
		font-size: 30rpx;
		color: #282c32;
		font-weight: bold;
		height: 60rpx;
		border-bottom: 1rpx solid #f5f5f5;
	}

	.warp_img {
		display: block;
		margin: 20rpx auto;
		width: 400rpx;
		height: auto;
	}
</style>
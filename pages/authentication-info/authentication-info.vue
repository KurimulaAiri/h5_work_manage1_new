/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/24
* @Description:实名已认证
*/
<template>
	<view>
		<view class="item">
			<view class='left'>证件照片</view>
			<view class='right'>已提交</view>
		</view>
		<view class="item">
			<view class='left'>姓名</view>
			<view class='right'>{{id_name}}</view>
		</view>
		<view class="item">
			<view class='left'>证件号码</view>
			<view class='right'>{{id_number}}</view>
		</view>
		<view class="item">
			<view class='left'>证件有效期</view>
			<view class='right'>{{id_validity}}</view>
		</view>
		<view class='goAuthentication' @click='goAuthentication()'>更改实名信息</view>
	</view>
</template>

<script>
	export default {
		onLoad: function(options) {
			if (options.id_name) {
				this.id_name = options.id_name
				this.id_number = options.id_number
				this.id_validity = options.id_validity
			} else {
				this.getAuthentication();
			}
		},
		data() {
			return {
				id_name: '',
				id_number: '',
				id_validity: '',
			}
		},
		methods: {
			//获取实名认证信息 
			getAuthentication() {
				var root = this;
				Http.get('identity_detail', {
					'openid': uni.getStorageSync('openid')
				}).then((res) => {
					if (res.data.success) {
						this.id_name = res.data.data[0].id_name
						this.id_number = res.data.data[0].id_number
						this.id_validity = res.data.data[0].id_validity
					} else {
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				})
			},
			//更改实名信息
			goAuthentication() {
				uni.showModal({
					title: '提示',
					content: '更改实名信息将重新审核',
					success: function(res) {
						if (res.confirm) {
							uni.navigateTo({
								url: '/pages/authentication-before/authentication-before',
							})
						} else if (res.cancel) {
							console.log('用户点击取消')
						}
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
		background-color: white;
		box-sizing: border-box;
		font-size: 30rpx;
	}

	.item {
		padding: 0 20rpx;
		display: flex;
		justify-content: space-between;
		height: 90rpx;
		line-height: 90rpx;
		font-size: 32rpx;
		border-bottom: 1px solid #e4e8f1;
	}

	.goAuthentication {
		padding: 0 20rpx;
		height: 90rpx;
		line-height: 90rpx;
		font-size: 32rpx;
		text-align: left;
		color: #aaa;
		width: 240rpx;
	}
</style>

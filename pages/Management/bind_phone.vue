<template>
	<view>
		<view class="from">
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>绑定手机:</view>
				<input class="form-input" placeholder="请输入手机号码" v-model="mobile" />
				<view v-if="mobile.length > 0" class='section-wrap-icon' @tap="mobile =''">&#xe6c6;</view>
			</view>
			<view class="form-cell Code_input">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>图形验证码:</view>
				<input class="form-input " placeholder="请输入图形验证码" v-model="codeImgValue" />
				<img @click="getVerificationCode()" :src="codeImg"  style="width: 200rpx;height: auto;position: absolute;top: 10px;right: 0;" >
			</view>
			<view class="form-cell Code_input">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>验证码:</view>
				<input class="form-input " placeholder="请输入验证码" v-model="mobile_code" />
				<view v-if="mobile_code.length > 0" class='section-wrap-icon' @tap="mobile_code =''">&#xe6c6;</view>
				<view class="account_ts">
					请注意:修改后新手机号将作为登录手机号登录快递猫。（手机号绑定非强制要求）
				</view>
				<button class="Code_btn" :loading="loadCode" :disabled="code_disabled" @click="goCode()">
					{{codeTime}}
				</button>
			</view>
		</view>

		<button class="set_button" :loading="btnLoading" @tap="submitForm()">
			确定
		</button>

	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		data() {
			return {
				code:'', //验证码ID
      			codeImg:'',//验证码图片
           		codeImgValue:'',//验证码回传
				btnLoading: false,
				loadCode: false,
				code_disabled: false,
				codeTime: '发送验证码',
				startTime: '',
				mobile_code: '', //验证码
				mobile: '', //手机号
				sign: '2',

			}
		},
		onShow: function(options) {
			this.getVerificationCode()
		},
	
		methods: {
			// 获取图片验证码
			getVerificationCode() {
				Http.get('/verification_code', {}).then(res => {
					console.log('res--->', res);
					if (res.data.success) {
						this.code = res.data.data.code;
						this.codeImg = res.data.data.img;
					}
				}).catch(() => {

				})
			},
			//发送验证码
			goCode() {
				if (!this.checkInputData()) {
					return;
				}
				if (!this.codeImgValue) {
					uni.showToast({
						title: '请输入图形验证码',
						icon: 'none',
						duration: 3000
					})
					return;
				}
				let para = {
					mobile: this.mobile,
					type: 'changeloginmobile_' + 'new',
					code: this.code,
					image_code: this.codeImgValue
				};
				if (uni.getStorageSync('is_ent') == true) {
					para.is_ent = 1
				}
				this.loadCode = true;

				Http.post('send_mobile_verify', para).then((res) => {
					if (res.data.success) {
						this.codeTime = ''
						uni.showToast({
							title: '验证码发送成功，请在2分钟内进行验证',
							icon: 'none',
							duration: 3000
						})
						this.code_disabled = true;
						let n = 120;
						this.codeTime = n + 's';
						this.startTime = setInterval(() => {
							n--;
							this.codeTime = n + 's';
							if (n <= 0) {
								clearInterval(this.startTime);
								this.code_disabled = false;
								this.codeTime = '发送验证码';
							}
						}, 1000)
					} else {
						uni.showToast({
							title: res.data.message,
							icon: 'none',
							duration: 2000
						})
					}
					this.loadCode = false;
				}).catch(() => {
					this.loadCode = false;
				})
			},


			//检查各个输入框不为空、正则判断
			checkInputData(name) {
				let root = this;
				//手机号验证
				if ((root.mobile == '' || root.mobile == null)) {

					uni.showToast({
						title: '请输入手机号码',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				// 手机正则 /^1[3456789]\d{9}$/ 固话正则 /^(\d3,4|\d{3,4}-)?\d{7,8}$/
				if (root.mobile != '' && root.mobile != null) {
					if ((root.mobile).match(/^1[3456789]\d{9}$/) || (root.mobile).match(
							/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {} else {

						uni.showToast({
							title: '错误手机号码',
							icon: 'none',
							duration: 2000
						})
						return false;
					}
				}
				//验证码验证
				if (name == 'mobile_code') {
					if ((root.mobile_code == '' || root.mobile_code == null)) {

						uni.showToast({
							title: '请输入验证码',
							icon: 'none',
							duration: 2000
						})
						return false;
					}
				}


				return true;
			},
			//绑定手机
			submitForm() {
				if (!this.checkInputData('mobile_code')) {
					return;
				}
				let para = {
					mobile: this.mobile,
					mobile_code: this.mobile_code,
					sign: this.sign
				};
				this.btnLoading = true;
				Http.put('mobile ', para).then((res) => {
					if (res.data.success) {
						if (sign) {
							this.sign = sign;
							this.mobile = '';
							this.mobile_code = '';
							clearInterval(this.startTime);
							this.code_disabled = false;
							this.codeTime = '发送验证码';
						} else {
							// this.isSuccess = true;
						}
					}
					uni.showToast({
						title: res.data.message,
						icon: 'none',
						duration: 2000
					})
					this.btnLoading = false;
				}).catch(() => {
					this.btnLoading = false;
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

	.from {

		height: auto;
		background-color: #ffffff;
		width: 700rpx;
		border-radius: 20rpx;
		margin: 25rpx 30rpx;
	}

	.form-cell {
		height: 88rpx;
		line-height: 88rpx;
		border-bottom: 1px solid #e2e2e2;
		font-size: 30rpx;
		color: #333333;
		position: relative;
		margin: 0 30rpx;


	}

	.form-cell:last-child {
		border-bottom: none
	}

	.form-cell-tit {
		width: 180rpx;
		display: inline-block;
		color: #333;
		height: 88rpx;
		line-height: 88rpx;
	}





	.right_icon {
		width: 15rpx;
		height: 26rpx;
		position: absolute;
		right: 0;
		top: 30rpx;

	}

	.form-input {
		color: #333;
		font-size: 28rpx;
		vertical-align: text-bottom;
		display: inline-block;
	}

	.form-input:focus {
		padding-left: 10rpx;
	}

	.Code_input .form-input {
		width: 30%;
	}

	.Code_btn {
		width: 190rpx;
		height: 50rpx;
		background: rgba(40, 130, 216, 0.1);
		text-align: center;
		color: #2882d8;
		border-radius: 10rpx;
		text-align: center;
		margin: 0 auto;
		font-size: 28rpx;
		line-height: 50rpx;
		position: absolute;
		top: 20rpx;
		right: 0;
		z-index: 9;
		box-sizing: border-box;
		padding-left: 14rpx;
		padding-right: 14rpx;

	}

	.section-wrap-icon {
		font-family: iconfont;
		flex-shrink: 0;
		width: 40rpx;
		height: 100%;
		/* padding-left: 6px;
		padding-right: 6px; */
		font-size: 20px;
		color: #bbb;
		vertical-align: middle;

	}

	.form-cell .section-wrap-icon {
		position: absolute;
		top: 0;
		right: 0rpx;
	}

	.Code_input .section-wrap-icon {
		right: 30%;
	}

	.set_button {
		width: 250rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		text-align: center;
		margin: 0 auto;
		font-size: 32rpx;
		color: #ffffff;
		line-height: 80rpx;
		font-weight: bold;
		margin-bottom: 40rpx;
		margin-top: 140rpx;
	}

	.account_ts {
		/* width: 120rpx; */
		/* height: 45rpx; */
		padding: 10rpx;
		background: rgba(40, 130, 216, 0.1);
		text-align: left;
		border-radius: 10rpx;
		font-size: 24rpx;
		font-weight: normal;
		font-stretch: normal;
		line-height: 45rpx;
		color: #2882d8;
		margin: 20rpx 0;
	}
</style>

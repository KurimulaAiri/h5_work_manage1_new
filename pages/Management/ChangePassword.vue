<template>
	<view>
		<view class="from">
			<view class="form-cell">
				<view class="form-cell-tit">手机号:</view>
				<input type="number" v-model="mobile" placeholder="请输入手机号" disabled class="form-input" style="color: #999;" />
			</view>
			<view class="form-cell" style="display: flex;">
				<view>
					<view style="display: flex;">
						<view class="form-cell-tit"><text style="color: #e00;">*</text>图片验证码:</view>
						<input type="text" v-model="codeImgValue" placeholder="请输入图片验证码" class="form-input"
							style="width: 120px; height: 44px;" />
						<view v-if="codeImgValue.length > 0" class="section-wrap-icon_" @tap="codeImgValue = ''">&#xe6c6;</view>
					</view>
				</view>
				<img :src="codeImg" @click="getVerificationCode()" style="width: 110px; height: auto; vertical-align: bottom;">
			</view>
			<view class="form-cell" style="display: flex;">
				<view>
					<view style="display: flex;">
						<view class="form-cell-tit"><text style="color: #e00;">*</text>手机验证码:</view>
						<input class="form-input" type="number" placeholder="请输入手机验证码" v-model="mobile_code"
							style="width: 120px; height: 44px;" />
						<view v-if="mobile_code.length > 0" class="section-wrap-icon_" @tap="mobile_code = ''">&#xe6c6;</view>
					</view>
				</view>
				<view class="authcode-wrapper">
					<text v-if="seconds == 0" @click="sendAuthcode">发送验证码</text>
					<text v-else>{{ seconds }}s</text>
				</view>
			</view>
			<!-- <view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>原密码:</view>
				<input class="form-input" type="password" placeholder="请输入原密码" v-model="password.oldpwd"/>
				<view v-if="password.oldpwd.length > 0" class="section-wrap-icon" @tap="password.oldpwd = ''">&#xe6c6;</view>
			</view> -->
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>新密码:</view>
				<input type="password" v-model="newpwd" placeholder="请输入新密码" class="form-input" />
				<view v-if="newpwd.length > 0" class="section-wrap-icon" @tap="newpwd = ''">&#xe6c6;</view>
			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>确认密码:</view>
				<input type="password" v-model="confirmpwd" placeholder="请再次输入新密码" class="form-input" />
				<view v-if="confirmpwd.length > 0" class="section-wrap-icon" @tap="confirmpwd = ''">&#xe6c6;</view>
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
				bind_mobile: false, // 是否已绑定手机
				code: '', // 验证码ID
				codeImg: '', // 验证码图片
				codeImgValue: '', // 验证码输入值
				mobile: '',
				mobile_code: '',
				seconds: 0,
				isClickSendCode: false,
				newpwd: '',
				confirmpwd: '',
				btnLoading: false,
			}
		},
		created() {
			this.getUserInfo();
			this.getVerificationCode();
		},
		methods: {
			// 获取手机号
			getUserInfo() {
				Http.get('/userinfo').then(res => {
					if (res.data.success) {
						this.bind_mobile = res.data.data.bind_mobile;
						if (this.bind_mobile) {
							this.mobile = res.data.data.user_login;
						}
					}
				}).catch(() => {

				});
			},
			// 获取图形验证码
			getVerificationCode() {
				Http.get('/verification_code').then(res => {
					console.log('res--->', res);
					if (res.data.success) {
						this.code = res.data.data.code;
						this.codeImg = res.data.data.img;
					}
				}).catch(() => {

				})
			},
			// 发送验证码
			sendAuthcode() {
				if (!this.bind_mobile) {
					uni.showModal({
						title: '提示',
						content: '为了保护您账号的安全，请绑定手机号码！操作：修改手机--绑定新手机。',
						showCancel: false
					})
					return;
				}
				if (this.isClickSendCode) {
					return;
				}
				let rexpTel = /^[1][3,4,5,6,7,8,9][0-9]{9}$/;
				if (!rexpTel.test(this.mobile)) {
					uni.showModal({
						title: '提示',
						content: '请输入正确的手机号',
						showCancel: false
					})
					return;
				}
				if (!this.codeImgValue) {
					uni.showModal({
						title: '提示',
						content: '请输入图形验证码',
						showCancel: false
					})
					return;
				}
				this.isClickSendCode = true;
				Http.post('send_mobile_verify', {
					mobile: this.mobile,
					type: 'forgetpwd', // 忘记密码
					code: this.code,
					image_code: this.codeImgValue
				}).then((res) => {
					console.log('发送验证码：', res);
					if (res.data.success) {
						this.waitAmoment();
						uni.showToast({
							title: '发送成功'
						})
					} else {
						this.isClickSendCode = false;
						uni.showModal({
							title: '提示',
							content: res.data.message,
							showCancel: false
						})
					}
				})
			},
			waitAmoment() {
				let num = 120;
				let root = this;
				let s = setInterval(function() {
					root.seconds = --num;
					if (num <= 0) {
						clearInterval(s);
						root.isClickSendCode = false;
					}
				}, 1000)
			},
			//检查各个输入框不为空、正则判断
			checkInputData() {
				// 新密码验证
				if (this.newpwd == '' || this.newpwd == null) {
					uni.showToast({
						title: '请输入新密码',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				// 新密码验证长度
				if (/^(?=.*?[A-Z])(?=(.*[a-z]){1,})(?=(.*[\d]){1,})(?=(.*[\W]){1,})(?!.*\s).{8,16}$/g.test(this.newpwd)) {
					uni.showToast({
						title: '请输入包含英文字母大小写、数字和特殊符号的 8-16 位组合的密码',
						icon: 'none',
						duration: 2000
					})
					return;
				}
				// 再次新密码验证
				if ((this.confirmpwd == '' || this.confirmpwd == null)) {
					uni.showToast({
						title: '请再次输入密码',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				if (this.confirmpwd != this.newpwd) {
					uni.showToast({
						title: '两次输入的新密码不一致',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				return true;
			},
			submitForm() {
				if (!this.checkInputData()) {
					return;
				}
				this.btnLoading = true;
				let param = {
					newpwd: this.newpwd,
					confirmpwd: this.confirmpwd,
					mobile_code: this.mobile_code
				}
				Http.put('password', param).then((res) => {
					if (res.data.success) {
						// 更新token
						if (res.data.data.length > 0) {
							uni.setStorageSync('kdm_qyb_token', res.data.data);
						}
						uni.showToast({
							title: '恭喜你，修改成功~',
							icon: 'none',
							duration: 2000
						});
						this.btnLoading = false;
						setTimeout((res) => {
							uni.navigateBack({})
						}, 2000)
					} else {
						uni.showToast({
							title: res.data.message,
							icon: 'none',
							duration: 2000
						});
						this.btnLoading = false;
					}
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
		width: 180rpx;
		height: 50rpx;
		background-color: #2882d8;
		border-radius: 10rpx;
		text-align: center;
		margin: 0 auto;
		font-size: 28rpx;
		color: #ffffff;
		line-height: 50rpx;
		position: absolute;
		top: 20rpx;
		right: 0;
		z-index: 9;

	}

	.section-wrap-icon_ {
		font-family: iconfont;
		flex-shrink: 0;
		width: 40rpx;
		height: 100%;
		/* padding-left: 6px;
		padding-right: 6px; */
		font-size: 20px;
		color: #bbb;
		vertical-align: middle;
		position: absolute;
		top: 0;
		right: 240rpx;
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
		margin-top: 60rpx;
	}

	.authcode-wrapper {
		flex-shrink: 0;
		width: 150rpx;
		line-height: 100rpx;
		text-align: right;
		color: #2698ca
	}
</style>
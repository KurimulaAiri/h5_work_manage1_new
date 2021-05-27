<template>
	<view>
		<view class="from">
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>原密码:</view>
				<input class="form-input" type="password" placeholder="请输入原密码" v-model="password.oldpwd"/>
				<view v-if="password.oldpwd.length > 0" class='section-wrap-icon' @tap="password.oldpwd =''">&#xe6c6;
				</view>
			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>新密码:</view>
				<input class="form-input " type="password" placeholder="请输入新密码" v-model="password.newpwd" />
				<view v-if="password.newpwd.length > 0" class='section-wrap-icon' @tap="password.newpwd =''">&#xe6c6;
				</view>

			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>确认密码:</view>
				<input class="form-input " type="password" placeholder="请再次输入新密码" v-model="password.confirmpwd" />
				<view v-if="password.confirmpwd.length > 0" class='section-wrap-icon' @tap="password.confirmpwd =''">
					&#xe6c6;</view>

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
				password: {
					oldpwd: '',
					newpwd: '',
					confirmpwd: ''
				},
				btnLoading: false,
			}
		},
		methods: {
			//检查各个输入框不为空、正则判断
			checkInputData() {
				let root = this;
				//原密码验证
				if (root.password.oldpwd == '' || root.password.oldpwd == null) {

					uni.showToast({
						title: '请输入原密码',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				//新密码验证
				if (root.password.newpwd == '' || root.password.newpwd == null) {
					uni.showToast({
						title: '请输入新密码',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				//新密码验证长度
				if (root.password.newpwd.length < 6) {
					uni.showToast({
						title: '密码不小于6位',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				//再次新密码验证
				if ((root.password.confirmpwd == '' || root.password.confirmpwd == null)) {

					uni.showToast({
						title: '请再次输入密码',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				if (root.password.confirmpwd != root.password.newpwd) {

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
			        var root = this;
			        root.btnLoading = true;
			        let password = this.password;
			        Http.put('password', password).then((response) => {
			          if (response.data.success) {
			            //更新token
						if(response.data.data.length > 0){
							uni.setStorageSync('kdm_qyb_token', response.data.data);
						
						}

			            uni.showToast({
			              title: '恭喜你，修改成功~',
			             icon: 'none',
			             duration: 2000
			            });
			            root.btnLoading = false;
			          } else {
						  uni.showToast({
						    title: '对不起，原密码输入有误！',
						   icon: 'none',
						   duration: 2000
						  });
			          
			            root.btnLoading = false;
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
</style>

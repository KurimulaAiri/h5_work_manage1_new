<template>
	<view>
		<view class="info">
			<!-- <view class="tit">
				账号信息
			</view> -->
			<view class="ent">
				{{is_ent ? '企业版':'通用版'}}
			</view>
			<view class="account_msg">
				<view >账号：{{userInfo.user_login}}</view>
				<view class="account_btn" @tap="copy()">
					复制
				</view>
				<view class="account_ts" v-if="!set_password">
					默认密码：123456，请及时修改密码！
				</view>
			</view>
			
		</view>
		<!-- 页面跳转 -->
		<view class="info" >
			<view class="form-cell" @tap="go_bind_phone()" v-if="!bind_mobile">
				绑定手机
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
			<view class="form-cell" @tap="go_ChangePassword()">
				修改密码
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
		</view>
		
		<view class="set_button" @tap="showEmpower = true">
			切换账号
		</view>
		
		<view class="explain" v-if="!explainShow && remind == '0'">
			<view class="tip">
				企业版初始化设置说明
				<view class="no_reminders" @tap="dono_reminders()">
					不再提醒
				</view>
			</view>
			<view style="font-size: 14px;">1、复制以下地址</view>
			<view class="copy">
				<view class="copy_url">{{ copyMsg }}</view>
				<image @tap="copy1()" class="copy_btn" src="../../static/images/copy_but.png"></image>
			</view>
			<view style="font-size: 14px;">2、点击企业微信登录，企业微信管理员扫码登录</view>
			<view style="text-align: center; margin-top: 10rpx;">
				<image src="../../static/images/image1111.png" style="width: 520rpx; height: 280rpx;"></image>
			</view>
			<view style="font-size: 14px;">其他登录方式：</view>
			<view style="font-size: 14px; color: grey;">复制账号通过账号密码登录；</view>
			<view style="font-size: 14px; color: grey;">绑定手机号码通过手机号码密码登录。</view>
			<view style="font-size: 14px; margin: 30rpx 0;">3、根据新手引导完成【快递月结设置】、【面单打印设置】。</view>
			<view style="font-size: 14px; text-align: center;">联系客服：0592-5735632</view>
		</view>
		
		<template v-if="remind == '0'">
			<e-modal :visible.sync="explainShow" @cancel="handleCancel" class="initial_box">
				<view style="padding: 20rpx;">
					<view class="tip">
						企业版初始化设置说明
						<view class="no_reminders" style="color: #000;" @tap="explainShow = false">
							关闭
						</view>
					</view>
					<view style="font-size: 14px;">1、复制以下地址</view>
					<view class="copy">
						<view class="copy_url">{{ copyMsg }}</view>
						<image @tap="copy1()" class="copy_btn" src="../../static/images/copy_but.png" style="padding-left: 0;"></image>
					</view>
					<view style="font-size: 14px;">2、点击企业微信登录，企业微信管理员扫码登录</view>
					<view style="text-align: center; margin-top: 10rpx;">
						<image src="../../static/images/image1111.png" style="width: 520rpx; height: 280rpx;"></image>
					</view>
					<view style="font-size: 14px;">其他登录方式：</view>
					<view style="font-size: 14px; color: grey;">复制账号通过账号密码登录；</view>
					<view style="font-size: 14px; color: grey;">绑定手机号码通过手机号码密码登录。</view>
					<view style="font-size: 14px; margin: 30rpx 0;">3、根据新手引导完成【快递月结设置】、【面单打印设置】。</view>
					<view style="font-size: 14px; text-align: center;">联系客服：0592-5735632</view>
				</view>
			</e-modal>
		</template>
		
		<!-- 关联授权 -->
		<template>
			<e-modal :visible.sync="showEmpower" @cancel="handleCancel">
				<form class="Empower-form">
		
		
					<view class="Empower-title">
						关联授权
					</view>
		
					<view class="Empower-edition uni-form-item">
						<view class="title"> <text style="color: #e00;">*</text>快递猫</view>
						<radio-group style=" margin-left: 20rpx;">
		
							<label class="radio" style=" margin-right: 20rpx;" @tap="Edition ='1'">
								<radio value="1" checked="true" style="transform:scale(0.7);color: rgb(40, 130, 216)" />企业版</label>
							<label class="radio" @tap="Edition ='0'">
								<radio value="2" style="transform:scale(0.7);color: rgb(40, 130, 216)" />通用版</label>
						</radio-group>
					</view>
		
					<view class="uni-form-item uni-column" :class="inputUsername">
						<view class="title"> <text style="color: #e00;">*</text>授权账号</view>
						<input class="uni-input" placeholder='请输入快递猫账号' placeholder-class="placeholder" v-model="username ">
						<view v-if="username.length > 0" class='section-wrap-icon' @tap="username =''">&#xe6c6;</view></input>
		
					</view>
		
					<view class="uni-form-item uni-column" :class="inputPassword">
						<view class="title"><text style="color: #e00;">*</text>密码</view>
						<input password class="uni-input" placeholder='请输入密码' placeholder-class="placeholder" v-model="password">
						<view v-if="password.length > 0" class='section-wrap-icon' @tap="password =''">&#xe6c6;</view></input>
		
					</view>
					
					
		
					<view class="Empower-phone">
						如有问题可联系：0592-5735632
					</view>
		
					<view class="uni-btn-v">
						<div class="uni-modal__btn uni-modal__btn_default" style="color: rgb(0, 0, 0);border-right: 1px solid #d5d5d6;"
						 @tap='formReset()'>
							取消</div>
						<div class="uni-modal__btn uni-modal__btn_primary" style="color: rgb(0, 122, 255);" @tap='formSubmit()'>
							确定</div>
		
					</view>
		
				</form>
			</e-modal>
		</template>
		
		
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	import h5Copy from '../../static/junyi-h5-copy/junyi-h5-copy.js';
	
	export default {
		data() {
			return {
				copyMsg: 'http://www.kuaidimao.com/business/#/login',
				explainShow: true,
				remind: '0', //不再提醒
				
				
				showEmpower: false, //授权关联
				Edition: '1', //授权版本来源 1企业版 2通用版
				username: '', //授权账号
				password: '', //密码
				inputUsername: '', //授权账号输入框样式
				inputPassword: '', //密码输入框样式
				
				is_ent:'', //是不是企业版
				userInfo:'', //账号信息
				set_password:"",//修改密码
				bind_mobile:"",//绑定手机
				
			}
		},
		onShow: function(options) {
			
			if(uni.getStorageSync('remind')){
				console.log('111');
				this.remind = uni.getStorageSync('remind'); //不再提醒
			}else{
				console.log('222');
			}
			console.log('remind--->', this.remind);

			if(uni.getStorageSync('is_ent') == true){
				this.is_ent = true
			}else{
				this.is_ent = false	
			}
			this.getUserInfo()

		},
		methods: {
			//复制信息
			copy1() {
				let content = this.copyMsg; // 复制内容，必须字符串，数字需要转换为字符串
				let result = h5Copy(content);
				if (result === false) {
					uni.showToast({
						title: '不支持复制',
					})
				} else {
					uni.showToast({
						title: '网址已复制',
						icon: 'none'
					})
				}
			},
			//本次不再提醒
			 dono_reminders(){
				this.remind = '1';
				uni.setStorageSync('remind', '1'); //设置不再提示
			 },
			
			
			
			//去绑定手机
			go_bind_phone(){
				uni.navigateTo({
					url: '../Management/bind_phone',
				})
			},
			//去修改密码
			go_ChangePassword(){
				uni.navigateTo({
					url: '../Management/ChangePassword',
				})
			},
			//获取账号信息
			  getUserInfo() {
			      Http.get("/userinfo").then((res) => {
			         this.userInfo = res.data.data
					 this.set_password = this.userInfo.set_password
					 this.bind_mobile =  this.userInfo.bind_mobile
			      });
			    },
			
			//发送授权信息
			formSubmit: function(e) {

				let root = this;
				if (!root.checkInputData()) {
					return;
				}
				var para = {
					openid: uni.getStorageSync('openid'),
					user_login: root.username,
					password: root.password,
					is_ent: root.Edition
			
				}
				console.log('授权信息传递', para)
				Http.post('bind_company_wc_app', para).then((res) => {
					if (res.data.success) {
						console.log('正确信息', res.data.message);
						uni.setStorageSync('sceneFirst', res.data.data.state)
						uni.showModal({
							title: '提示',
							content: '授权成功，请确认跳转首页，重新加载',
							confirmText:'确认跳转',
							showCancel:false,
							success: function (res) {
							  window.location.href =
							  	`${uni.getStorageSync('domain')}/h5_work_manage1?openid=${uni.getStorageSync('openid')}&is_admin=${uni.getStorageSync('is_admin')}&state=${uni.getStorageSync('sceneFirst')}`;
							},

						})
						
						this.showEmpower = false
					} else {
						console.log('错误信息', res.data.message);
						uni.showModal({
							title: '提示',
							content: res.data.message,
							
						})
			
					}
				}).catch(() => {});
			
			
			
			
			},
			formReset: function(e) {
				console.log('清空数据')
				this.showEmpower = false
				this.showInitialbox = true
			},
			
			
			//检查各个输入框不为空、正则判断
			checkInputData() {
				let root = this;
				//授权账号验证
				console.log(root.username)
				if (root.username == '' || root.username == null) {
					this.showSomething('请先输入快递猫账号');
					this.inputUsername = 'active';
					return false;
				} else {
					this.inputUsername = '';
				}
				//密码验证
				if (root.password == '' || root.password == null) {
					this.showSomething('请先输入密码');
					this.inputPassword = 'active';
					return false;
				} else {
					this.inputPassword = '';
				}
			
			
			
			
			
				return true;
			},
			//输入框不为空、正则提示框
			showSomething(str) {
				var root = this;
				root.doShow = true
				root.something = str
				setTimeout(function() {
					root.doShow = false
					root.something = str
				}, 2000)
			},
			//复制信息
			copy() {
				let content = this.userInfo.user_login // 复制内容，必须字符串，数字需要转换为字符串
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
	.info{
		width: 700rpx;
			height: auto;
			background-color: #ffffff;
			border-radius: 20rpx;
			margin: 30rpx auto;
			padding:  0 20rpx;
			box-sizing: border-box;
	

	
	}
	.info .tit,.info .ent,.account_msg{
		
		font-size: 32rpx;
		font-weight: bold;
		line-height: 32rpx;
		color: #333333;
		padding: 30rpx 0 ;
		border-bottom: 1px solid #e2e2e2;
		
	}
	.info .ent ,.account_msg{
		font-weight: normal;
	}
	.account_msg{
		position: relative;
		border-bottom:none
	}
	.account_ts {
		/* width: 120rpx; */
		height: 45rpx;
		background: rgba(40, 130, 216, 0.1);
		text-align: center;
		border-radius: 10rpx;
		font-size: 24rpx;
		font-weight: normal;
		font-stretch: normal;
		line-height: 45rpx;
		color: #2882d8;
		margin-top: 20rpx;
	}
	.account_btn{
		width: 120rpx;
			height: 50rpx;
		background: rgba(40, 130, 216, 0.1);
		text-align: center;
			color: #2882d8;
			border-radius: 10rpx;
			text-align: center;
			margin:  0 auto;
			font-size: 28rpx;
			line-height: 50rpx;
			position: absolute;
			top: 20rpx;
			right: 0;
	}
	
	
	.from {
		width: 750rpx;
		height: auto;
		background-color: #ffffff;
		padding: 0 25rpx;
	}

	.form-cell {
		height: 88rpx;
		line-height: 88rpx;
		border-bottom: 1px solid #e2e2e2;
		font-size: 32rpx;
		color: #333333;
		position: relative;
		    /* margin-right: 50rpx; */
			
		
	}

	.form-cell:last-child {
		border-bottom: none
	}
	.form_cell_icon{
			width: 40rpx;
			height: 38rpx;
			    vertical-align: sub;
				padding-right: 20rpx;
	}
	.right_icon{
		width: 15rpx;
		height: 26rpx;
		position: absolute;
		right: 0;
		 top: 30rpx;

	}
	.Empower-form .Empower-title {
		padding: .5em 1.6em .6em;
		text-align: center;
		color: #333;
		font-size: 18px;
	}
	
	.Empower-form .uni-form-item {
		display: flex;
		height: 68rpx;
		line-height: 68rpx;
		margin-bottom: 18rpx;
	}
	
	.Empower-form .uni-form-item.active .uni-input {
		border: 1px solid #e00;
	}
	
	.Empower-form .uni-form-item .section-wrap-icon {
		position: absolute;
		right: 124rpx;
		font-size: 18px;
		height: auto;
	}
	
	.Empower-form .uni-form-item .uni-input {
		height: 68rpx;
		line-height: 68rpx;
		width: 60%;
		border: 1px solid #eee;
		margin-left: 20rpx;
		text-align: left;
		text-indent: 10rpx;
	}
	
	.Empower-form .uni-form-item .title {
		text-align: right;
		color: #333;
		font-size: 16px;
		width: 30%;
	
	}
	
	.Empower-form .Empower-phone {
		text-align: center;
		color: #a7aaac;
		font-size: 14px;
	
		margin-bottom: 15rpx;
	}
	
	.Empower-form .uni-btn-v {
		display: flex;
		text-align: center;
	
	}
	
	.Empower-form .uni-modal__btn {
		border-top: 1px solid #d5d5d6;
		line-height: 84rpx;
		display: block;
		flex: 1;
		color: #3cc51f;
		text-decoration: none;
		position: relative;
		font-size: 16px;
	}
	
	.Empower-form .Empower-edition {
		font-size: 16px;
		display: flex;
	
		color: #333;
	
	
	}
	.section-wrap-icon {
		font-family: iconfont;
		flex-shrink: 0;
		width: 40rpx;
		height: 100%;
		padding-left: 6px;
		padding-right: 6px;
		font-size: 20px;
		color: #bbb;
		vertical-align: middle;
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
	
	
	.explain{
		width: 700rpx;
		height: auto;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin: 20rpx auto;
		padding: 20rpx;
		box-sizing: border-box;
	}
	.tip{
		font-size: 32rpx;
		font-weight: bold;
		line-height: 32rpx;
		color: #333333;
		padding: 20rpx 0 ;
		
	}
	.no_reminders{
		float: right;
		font-size: 26rpx;
		line-height: 36rpx;
		font-weight: normal;
		color: #2882d8;
	}
	.copy{
		margin-top: 30rpx;
		margin-bottom: 30rpx;
	}
	.copy_url{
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
	.copy_btn{
		width: 60rpx;
		height: 60rpx;
		display: inline-block;
		vertical-align: text-top;
		padding-left: 20rpx;
	}
</style>

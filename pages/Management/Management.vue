<template>
	<view class="Management_page">
		<!-- 信息展示 -->
		<view class="Management_top">
			<view class="Management_msg">
				<view class="company_name">
					{{companyName}}
				</view>
				<view class="Management_name">
					管理员
				</view>
				<view class="edition_icon" @tap="go_Package_info()">
					<image class="edition_icon_img" :src="versionImage" mode=""></image>
				</view>
			</view>
		</view>

		<!-- 账户资金 -->
		<view class="fund_box" @click.stop="go_Pay()" v-if="is_ent &&  Isnomonth_company">
			<view class="fund_tit">
				<text class="icon">&#xe9f8;</text>资金账户
			</view>
			<view class="fund_msg">
				<view class="fund_msg_tit">
					当前可用余额(元)
				</view>
				<view class="fund_balance">
					{{balance - frozen_amount }}
				</view>
				<view class="fund_freeze">
					冻结{{frozen_amount}}
				</view>
			</view>

			<view class="btn_recharge" @click.stop="goPay_details()">
				充值
			</view>

			<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
		</view>

		<!-- 账户资金 -->


		<!-- 页面跳转 -->
		<view class="from">
			<view class="form-cell" @tap="go_account_info()">
				<image class="form_cell_icon" src="../../static/images/zhxx.png" mode=""></image>
				账号信息
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
			<view class="form-cell" @tap="go_Company_info()">
				<image class="form_cell_icon" src="../../static/images/gsxx2.png" mode=""></image>
				公司信息
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
			<view class="form-cell" @tap="go_order_detail()">
				<image class="form_cell_icon" src="../../static/images/icon01.png" mode=""></image>
				寄件明细
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
		</view>

		<!-- 更多设置操作说明	 -->

		<view class="Operating" v-if="showOperating_1">
			<view class="tit">
				更多设置操作说明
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
					<view class="Operating_item_msg">进入快递猫企业版设置</view>
				</view>
				<!-- 通用版 -->
				<view class="Operating_item" v-else>
					<image class="Operating_item_img" src="../../static/images/Operating3-2.png" mode=""></image>
					<view class="Operating_item_msg">进入快递猫通用版设置</view>
				</view>
			</view>

			<view class="copy">
				<view class="copy_url">或登录{{copyMsg}}</view>
				<image @tap="copy()" class="copy_btn" src="../../static/images/copy_but.png" mode=""></image>
			</view>

		</view>
		
		
		<!-- 无内测资格  qualification-->
<!-- 		<template>
			<e-modal :visible.sync="qualification" @cancel="qualification = false" width="680rpx">
				<view class="mouth_box">
					<view class="mouth_title">
						温馨提示
						<text class="closeIcon" @click.stop="qualification = false">&#xe9ee;</text>
					</view>
					<view class="mouth_msg2">优惠寄处于内测阶段,如需体验请联系客服：<a href='tel:0592-5735632'>0592-5735632</a></view>
					<view class="mouth_btn1" @click="doCall()">
						<a href='tel:0592-5735632'>联系客服</a>
					</view>
				</view>
			</e-modal>
		</template> -->
		<!-- 无内测资格 -->




	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	import h5Copy from '../../static/junyi-h5-copy/junyi-h5-copy.js';

	export default {


		data() {
			return {
				// qualification: false, //内测资格
				Isnomonth_company: false, //内测资格
				showOperating_1: true, //提示
				companyName: '', //公司名称
				version: '', //版本信息
				versionImage: '', //版本LOGO
				is_ent: '', //是不是企业版
				balance:'',//总额
				frozen_amount:''//冻结
			}
		},
		onShow: function(options) {
			this.showOperating_1 = uni.getStorageSync('showOperating_1') //不再提醒
			this.Isnomonth_company = uni.getStorageSync('Isnomonth_company')
			
			
			if (uni.getStorageSync('is_ent') == true) {
				this.is_ent = true
				this.getEnt_Version() //获取版本信息--企业
				this.copyMsg = 'https://www.kuaidimao.com/business'
				this.getCompany() //获取公司名称
			} else {
				this.is_ent = false
				this.getCur_Version() //获取版本信息--通用
				this.copyMsg = 'https://www.kuaidimao.com/webstore'
				this.getCompany() //获取公司名称
			}



		},
		methods: {
			//取寄件明细
			go_order_detail(){
				uni.navigateTo({
					url:'../checkExpress/checkExpress'
				})
			},
			doCall(){
					uni.makePhoneCall({
						phoneNumber: '0592-5735632' 
					});
			},
			
			//去充值详情
			goPay_details() {
				if(this.Isnomonth_company){
					uni.navigateTo({
						url: '../Pay/Pay_details',
					})
				}else{
					// this.qualification = true
				}
				
				
			},
			
			//去充值页面
			go_Pay() {
				if(this.Isnomonth_company){
					uni.navigateTo({
						url: '../Pay/Pay?balance='+this.balance +'&frozen_amount=' + this.frozen_amount,
					})
				}else{
					// this.qualification = true
				}

				
				
			},
			//获取公司信息
			getCompany() {
				var root = this;
				let url = ''
				if (this.is_ent == true) {
					url = 'ent_get_company_info' //企业
				} else {
					url = 'company_info' //通用
				}
				Http.get(url).then((res) => {
					// uni.showLoading()
					let companyinfo = res.data.data;
					if (companyinfo != null && companyinfo != '') {
						root.companyName = (companyinfo.name == null || companyinfo.name == '') ? '' : companyinfo.name;
						root.balance = companyinfo.balance
						root.frozen_amount = companyinfo.frozen_amount
					}
					uni.setStorageSync('companyinfo', res.data.data); //存公司信息

				})
			},
			//获取版本信息--企业
			getEnt_Version() {
				Http.get('ent_version').then((res) => {
					if (res.data.success) {
						this.version = res.data.data;
						this.versionImage = this.version.ownerEdition.image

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
							} else {
								this.versionImage = require('../../static/images/versionImage_1.png')
							}


						}
					}).catch(() => {});
			},



			//本次不再提醒
			dono_reminders() {
				this.showOperating_1 = false
				uni.setStorageSync('showOperating_1', false); //设置提示--管理员页面	
			},
			//去账号信息
			go_account_info() {
				uni.navigateTo({
					url: '../Management/account_info',
				})
			},
			//去公司信息
			go_Company_info() {
				uni.navigateTo({
					url: '../Management/Company_info',
				})
			},
			//去版本页面
			go_Package_info() {
				uni.navigateTo({
					url: '../Management/Package_info',
				})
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

	.Management_top {
		width: 100%;
		height: 100rpx;
		background-color: #2882d8;
		margin-bottom: 120rpx;
	}

	.Management_msg {
		width: 700rpx;
		height: 200rpx;
		background-color: #ffffff;
		box-shadow: 0px 10rpx 10rpx 0rpx rgba(2, 59, 114, 0.1);
		border-radius: 20rpx;
		margin: 0 auto;
		box-sizing: border-box;
		padding: 46rpx 60rpx;
		position: relative;
	}

	.company_name {
		font-size: 36rpx;
		font-weight: normal;
		font-stretch: normal;
		line-height: 36rpx;
		color: #333333;
		font-weight: bold;
	}

	.Management_name {
		width: 120rpx;
		height: 50rpx;
		background: rgba(40, 130, 216, 0.1);
		text-align: center;
		color: #2882d8;
		border-radius: 10rpx;
		font-size: 24rpx;
		font-weight: normal;
		font-stretch: normal;
		line-height: 50rpx;
		margin-top: 24rpx;
	}

	.edition_icon {
		position: absolute;
		right: 60rpx;
		top: 38rpx;
	}

	.edition_icon_img {
		width: 130rpx;
		height: 118rpx;
	}

	.from {
		width: 750rpx;
		height: auto;
		background-color: #ffffff;
		padding: 0 45rpx;
		box-sizing: border-box;
	}

	.form-cell {
		height: 88rpx;
		line-height: 88rpx;
		border-bottom: 1px solid #e2e2e2;
		font-size: 32rpx;
		color: #333333;
		position: relative;


	}

	.form-cell:last-child {
		border-bottom: none
	}

	.form_cell_icon {
		width: 40rpx;
		height: 38rpx;
		vertical-align: sub;
		padding-right: 20rpx;
	}

	.right_icon {
		width: 15rpx;
		height: 26rpx;
		position: absolute;
		right: 0;
		top: 30rpx;

	}

	.Operating {
		width: 700rpx;
		height: auto;
		background-color: #ffffff;
		border-radius: 20rpx;
		/* position: fixed; */
		bottom: 30rpx;
		left: 25rpx;
		padding: 0 20rpx;
		box-sizing: border-box;
		margin: 30rpx auto;
		margin-top: 60rpx;
		padding-bottom: 10rpx;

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

	.fund_box {
		width: 750rpx;
		height: 280rpx;
		background-color: #ffffff;
		box-sizing: border-box;
		padding: 30rpx 45rpx;
		margin-bottom: 20rpx;
		position: relative;
	}

	.fund_tit {
		font-size: 30rpx;
		color: #333333;
	}

	.fund_tit .icon {
		font-family: iconfont;
		color: #2882d8;
		font-size: 38rpx;
		padding-right: 20rpx;
	}

	.fund_msg {
		margin-left: 60rpx;
		margin-top: 25rpx;
	}

	.fund_msg_tit {
		font-size: 24rpx;
		color: #333333;
		margin-bottom: 4rpx;
	}

	.fund_balance {
		font-size: 48rpx;
		color: #2882d8;
		font-weight: bold;
	}

	.fund_freeze {
		font-size: 24rpx;
		color: #2882d8;
		padding: 14rpx 20rpx;
		background: rgba(40, 130, 216, 0.1);
		border-radius: 10rpx;
		display: inline-block;
	}
	.btn_recharge{
			width: 140rpx;
			height: 80rpx;
			background-color: #2882d8;
			border-radius: 20rpx;
				font-weight: bold;
				font-size: 30rpx;
				color: #ffffff;
				text-align: center;
				line-height: 80rpx;
				position: absolute;
				top: 100rpx;
				right: 80rpx;
	}
	.fund_box .right_icon{
		top: 127rpx;
		right: 45rpx;
	}
	
	
	
	.mouth_title {
		font-size: 36rpx;
		line-height: 62rpx;
		color: #282c32;
		font-weight: bold;
		text-align: center;
		padding: 20rpx;
		position: relative;
	}
	
	.closeIcon {
		font-family: iconfont;
		font-size: 30rpx;
		color: #999999;
		position: absolute;
		right: 30rpx;
	}
	
	.mouth_msg {
		color: #333333;
		font-size: 28rpx;
		text-align: left;
		margin-left: 100rpx;
		margin-bottom: 10rpx;
	}
	.mouth_msg2 {
		color: #333333;
		font-size: 28rpx;
		text-align: center;
		margin: 0 20rpx;
		margin-bottom: 10rpx;
	}
	.mouth_msg2 a{
		color: #333333;
		text-decoration: none;
	}
	.mouth_btn1 {
		width: 360rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		color: #ffffff;
		font-weight: bold;
		margin: 40rpx auto;
	}
	.mouth_btn1 a{
			color: #ffffff;
			text-decoration: none;
	}
</style>

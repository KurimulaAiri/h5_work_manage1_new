/**
* @Company 厦门流通宝科技有限公司
* @author jzm
* @date 2020/09/29
* @Description:企业微信寄件点选择页
*/
<template>
	<view>
		<view class="wrap-search">
			<view class='section'>
				<view class='section-wrap'>
					<view class='section-wrap-icon'>&#xe6d8;</view>
					<input class='section-wrap-input' placeholder='请输入寄件点名称' placeholder-class="placeholder" @input='keywordChange'
					 v-model="keyword"></input>
					<view v-if="keyword.length > 0" class='section-wrap-icon' @tap="keyword =''">&#xe6c6;</view>
				</view>
				<view class="search-btn" @tap='getPointList()'>搜索</view>
			</view>
		</view>
	
		




		<view class="wrap-banner" v-if="bannerList.banner.length != 0">
				 <swiper class="swiper" circular="true" indicator-dots="true" autoplay="true" indicator-active-color="#ffffff" indicator-color="rgba(255, 255, 255, .3)">
					<!--#ifdef MP-WEIXIN -->
					<swiper-item v-for="item in bannerList.banner" :key='item' @click="goBanner1(bannerList)">
						<image :src="item.value"></image>
					</swiper-item>
					<!--  #endif -->
					<!--#ifdef MP-ALIPAY || H5 -->
					<swiper-item v-for="item in bannerList.banner" :key='item.value'>
						<image :src="item.value" @click="goBanner" :data-url='item.value'></image>
					</swiper-item>
					<!--  #endif -->
				</swiper>
			</view>
			<!--banner广告-->
			<!--默认头部背景图片-->
			<image v-else class='bgimg' src='../../static/images/jjd.png'></image>









		<view class="pointList">
			<view class="point-item"   :class=" item.expired ? 'point-item-no': ''" v-for="(item, index) in DeliveryPointList" :key='index' @tap='pointChange(item)'>
				
				<view class="point-dq" v-if="item.expired">
					<image class='point-dqimg' src="../../static/images/jjd-dq.png"></image>
				</view>
				<view class="point-logo">
					<image class='point-logoimg' :src="item.site_pic_url || logo_url"></image>
				</view>
				
				<view class="point-name">
					<view>{{item.site_name}}</view>
				</view>
				
			</view>
		</view>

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
					<view class="uni-form-item uni-column" :class="inputCompany">
						<view class="title"><text style="color: #e00;">*</text>公司名称</view>
						<input class="uni-input" placeholder='请输入公司名称' placeholder-class="placeholder" v-model="company">
						<view v-if="company.length > 0" class='section-wrap-icon' @tap="company =''">&#xe6c6;</view></input>

					</view>
					<view class="uni-form-item uni-column" :class="inputPhone">
						<view class="title"><text style="color: #e00;">*</text>联系电话</view>
						<input class="uni-input" placeholder='请输入联系电话' placeholder-class="placeholder" v-model="phone">
						<view v-if="phone.length > 0" class='section-wrap-icon' @tap="phone =''">&#xe6c6;</view></input>

					</view>
					<view class="uni-form-item uni-column">
						<view class="title">邀请码</view>
						<input class="uni-input" placeholder='请输入邀请码' placeholder-class="placeholder" v-model="invitation">
						<view v-if="invitation.length > 0" class='section-wrap-icon' @tap="invitation =''">&#xe6c6;</view></input>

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
		<view class="showError" v-if="doShow">{{something}}</view>


	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onShow: function(options) {

			//#ifdef H5


			
			uni.removeStorageSync('sceneFirst');

			//企业微信端寄件助手H5设置 打包时在h5的manifest.json配置中进行配置运行的路径/h5_send_work/
			// uni.setStorageSync('domain', 'https://dev.kuaidimao.com'); //本地调试的

			let url = window.location.origin;
			uni.setStorageSync('domain', url);
			let openId = window.location.href.indexOf('openid=') === -1;
			if (openId) {
				return;
			} else {
				let openid = window.location.href.split('openid=')[1].split('&')[0];
				uni.setStorageSync('openid', openid);
			}
			if (window.location.href.indexOf('state=') === -1 ) {
				return
			} else {
				let state = window.location.href.split('state=')[1].split('#')[0];
				if (uni.getStorageSync('sceneFirst')) {
					this.getPointList() //获取初始列表
					return
				}else{
					uni.setStorageSync('sceneFirst', state)
				}
			}
			if (uni.getStorageSync('sceneFirst')) {
				this.getPointList() //获取初始列表
			} else {
				this.showEmpower = true
				return
			}
			// //企业微信端寄件助手H5设置
			//#endif

			// if (this.once) {
			// 	//设置初始化参数
			// 	this.setFormData();
			// }
			this.getBanners()//获取banner广告
			
			
		},

		data() {
			return {
				keyword: "",
				logo_url: require('../../static/images/jjd-icon.png'), //默认logo
				DeliveryPointList: [],
				showEmpower: false,
				Edition: '1', //版本来源 1企业版 2通用版
				username: '', //授权账号
				password: '', //密码
				company: '', //公司名称
				phone: '', //联系电话
				invitation: '', //邀请码
				something: '出现错误', //输入框不为空提示
				doShow: false, //输入框不为空提示显示

				inputUsername: '', //授权账号输入框样式
				inputPassword: '', //密码输入框样式
				inputCompany: '', //公司名称输入框样式
				inputPhone: '', //联系电话输入框样式
				bannerList: [],//banner广告

				
			




			}
		},
		methods: {
		//获取banner广告
			getBanners() {
				Http.get('ads', {
					source: '3'
				}).then((res) => {
					if (res.data.success) {
						this.bannerList = res.data.data;
					}
				})
			},
				//广告点击量
			clickBanner(id) {
				Http.get('ads_click', {
					id: id
				}).then((res) => {
					if (res.data.success) {
						console.log(res.data.data)
					}
				})
			},
			goBanner1(item){
				let root = this;
				if (item.type == '1'){
					uni.navigateTo({
						url: '../bannerDetail/bannerDetail?url=' + item.url,
						success(res) {
							root.clickBanner(item.id);
						},
					})
				}
			},
			//点击广告跳转
			goBanner(bannerList) {
				let root = this;
				if (bannerList.type == '1') {
					uni.navigateTo({
						url: '../bannerDetail/bannerDetail?url=' + bannerList.url,
						success(res) {
							root.clickBanner(bannerList.id);
						},
					})
				} else {
					//#ifndef H5 || APP-PLUS
					uni.navigateToMiniProgram({
						appId: bannerList.app_id,
						path: bannerList.url,
						extraData: {
							foo: 'bar'
						},
						envVersion: 'release',
						success(res) {
							root.clickBanner(bannerList.id);
						},
						fail(res) {

						}
					})
					//#endif
				}
			},
			//条件搜索输入框
			keywordChange: function(e) {
				this.keyword = e.detail.value
				console.log('this.keyword', this.keyword)
			},
			//条件搜索
			getPointList: function() {
				console.log('search.keyword', this.keyword)
				Http.get('sender_site_list', {
					state: uni.getStorageSync('sceneFirst'),
					keyword:this.keyword
				}).then((res) => {
					if (res.data.success) {
					   
					   this.DeliveryPointList = res.data.data
					   console.log('寄件点列表', this.DeliveryPointList)
					} else {
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				});
			},
			//寄件点跳转
			pointChange: function(e) {
				if(e.expired){
				  return	
				}else{
					uni.setStorageSync('scene', e.p_uuid)
					console.log('寄件点参数--------', e.p_uuid)
					console.log('存储寄件点参数-----', uni.getStorageSync('scene'))
					uni.redirectTo({
						url: '../express/express'
					})
				}
			},
			//发送授权信息
			formSubmit: function(e) {
				let root = this;
				if (!root.checkInputData()) {
					return;
				}
				var para = {
					openid:uni.getStorageSync('openid'),
					user_login: root.username,
					password: root.password,
					company_name: root.company,
					mobile: root.phone,
					code: root.invitation,
					is_ent: root.Edition

				}
				console.log('授权信息传递', para)
				Http.post('bind_company_wc_app', para).then((res) => {
					if (res.data.success) {
					 console.log('正确信息',res.data.message);
					 uni.showModal({
					 	title: '提示',
					 	content: '授权成功',
					 })
					 uni.setStorageSync('sceneFirst', res.data.data.state)
					 this.getPointList() //获取初始列表
					 this.showEmpower = false
					} else {
						console.log('错误信息',res.data.message);
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
						
					}
				}).catch(() => { });
			



			},
			formReset: function(e) {
				console.log('清空数据')
				this.showEmpower = false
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
				//公司名称验证
				if (root.company == '' || root.company == null) {
					this.showSomething('请先输入公司名称');
					this.inputCompany = 'active';
					return false;
				} else {
					this.inputCompany = '';
				}

				//联系电话验证
				console.log('phone', root.phone);
				console.log('tel', root.phone);
				if ((root.phone == '' || root.phone == null)) {
					this.showSomething('请先输入联系电话');
					this.inputPhone = 'active';
					return false;
				}
				// 手机正则 /^1[3456789]\d{9}$/ 固话正则 /^(\d3,4|\d{3,4}-)?\d{7,8}$/
				if (root.phone != '' && root.phone != null) {
					if ((root.phone).match(/^1[3456789]\d{9}$/) || (root.phone).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {
						this.inputPhone = '';
					} else {
						this.showSomething('错误的联系电话');
						this.inputPhone = 'active';
						return false;
					}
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




		}
	}
</script>


<style>
	page {
		width: 100%;
		height: 100%;
		font-family: '微软雅黑';
		background-color: #eee;
		    overflow-x: hidden;
	}

	.wrap-search {
		width: 100%;
		height: 60px;
		padding: 0 15px;
		background-image: linear-gradient(0deg,
			#209df1 0%,
			#2490e5 50%,
			#2882d8 100%),
			linear-gradient(#2882d8,
			#2882d8);
		background-blend-mode: normal,
			normal;
	}



	.section {
		width: calc(100% - 30px);

		display: flex;
		height: 40px;
		line-height: 40px;
		justify-content: space-between;
		font-size: 16px;
		padding-top: 6px;
		color: #ffffff;
	}








	.section-wrap {
		border-radius: 20px;
		border: 1px solid #ffffff;
		flex-shrink: 1;
		display: flex;
		width: calc(100% - 52px);
		height: 94%;
		background-color: #ffffff;
	}

	.search-btn {
		font-weight: bold;
		letter-spacing: 2px;
	}


	.section-wrap-icon {
		font-family: iconfont;
		flex-shrink: 0;
		width: 25px;
		height: 100%;
		padding-left: 6px;
		padding-right: 2px;
		font-size: 22px;
		color: #bbb;
		vertical-align: middle;
	}

	.section-wrap-input {
		flex-shrink: 1;
		width: 100%;
		height: 100%;
		vertical-align: middle;
		color: #666666;
	}

	.placeholder {
		color: #ccc;
	}

	.section-scan {
		font-family: iconfont;
		padding-left: 14px;
		width: 20px;
		flex-shrink: 0;
		line-height: 32px;
		color: #2882d8;
		font-size: 25px;
	}

	.section-title {
		font-size: 14px;
		padding: 8px 0;
		color: #737373;
		line-height: 22px;

	}



	.wrap-banner {
		position: relative;
		height: 280rpx;
		padding: 10px;
	}

	.bgimg {
		width: 100%;
		height: 100%;
	}

	.pointList {
		display: flex;
		flex-wrap: wrap;
		padding: 0 10px;
		justify-content: space-between;
		    overflow-x: hidden;
	}

	.point-item {
		width: 335rpx;
		height: 120rpx;
		line-height: 120rpx;
		background-color: #ffffff;
		border-radius: 10px;
		margin-bottom: 10px;
		position: relative;
		
		
	}
	.point-item-no  .point-logoimg,.point-item-no  .point-name{
		opacity: 0.5;
	}
	.point-dqimg{
		width: 90rpx;
		height: 90rpx;
		position: absolute;
		right: 0;
		opacity: 1;
		z-index: 99;
	}
	.point-logo {
		width: 64rpx;
		height: 64rpx;

		border-radius: 50%;
		display: inline-block;
		margin: 28rpx 20rpx;
	}

	.point-logoimg {
		width: 64rpx;
		height: 64rpx;
		background-color: #2882d8;
		border-radius: 50%;
		display: block;

	}

	.point-name {
		display: inline-block;
		vertical-align: top;
		font-size: 30rpx;
		color: #666666;
		width: 220rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.showError {
		padding: 15rpx;
		position: absolute;
		top: 45%;
		box-sizing: border-box;
		left: 50%;
		transform: translate(-50%, 0);
		z-index: 999;
		color: #fff;
		text-align: center;
		font-size: 25rpx;
		border-radius: 6px;
		background: rgba(0, 0, 0, 0.8);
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
    .Empower-form .uni-form-item  .section-wrap-icon{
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
		margin-bottom: 0;
	}
</style>

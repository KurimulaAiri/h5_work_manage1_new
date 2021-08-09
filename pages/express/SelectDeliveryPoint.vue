/**
* @Company 厦门流通宝科技有限公司
* @author jzm
* @date 2020/09/29
* @Description:企业微信寄件点选择页
*/
<template>
	<view>


		<!--banner广告-->
		<!--默认头部背景图片-->
		<view class="wrap-banner" v-if="bannerList.banner && bannerList.banner.length != 0" :style="[{height: swiperHeight+ 'px'}]">
			<swiper class="swiper" circular="true" indicator-dots="true" autoplay="true" indicator-active-color="#ffffff"
			 indicator-color="rgba(255, 255, 255, .3)" :style="[{height: swiperHeight+ 'px'}]">

				<!--#ifdef MP-ALIPAY || H5 -->
				<swiper-item v-for="item in bannerList.banner" :key='item.value'>
					<!--  <image :src="item.value" class='bgimg' @click="goBanner(item)" :data-url='item.url'></image> -->
					<img :src="item.value" class='bgimg' @click="goBanner(item)" :data-url='item.url' />
				</swiper-item>
				<!--  #endif -->
			</swiper>
		</view>
		<!--banner广告-->

		<!-- 搜索框 -->
		<view class="wrap-search">
			<view class='section'>
				<view class='section-wrap'>

					<input class='section-wrap-input' placeholder='请输入寄件点名称' placeholder-class="placeholder" @input='keywordChange'
					 confirm-type="search" @confirm="getPointList()" v-model="keyword"></input>
					<view v-if="keyword.length > 0" class='section-wrap-icon' @tap="keyword =''">&#xe6c6;</view>
					<view class='section-wrap-icon' style="    font-weight: 600;" @tap='getPointList()'>&#xe6d8;</view>
				</view>
				<!-- <view class="search-btn" @tap='getPointList()' >搜索</view> -->

			</view>
			<view style="display: inline-block;vertical-align: bottom;position: relative;">
				<image class='install_icon' src='../../static/images/install_icon.png' @tap="go_Management"></image>
				<view class="install_reminder" v-if="adminpop == true">
					企业管理入口<br>
					进入管理后台，支持快递公司设置、寄件点管理、云打印机设置等
					<view class="install_konw" @tap="adminpop = false">
						我知道了
					</view>
				</view>
			</view>
		</view>

		<!-- 定位--寄件点设置 -->
		<view class="location-box" v-if="sceneFirst != ''">
			<image class="location_icon" src='../../static/images/location-icon.png'></image>
			<view class="location_name" v-if="province != ''">
				{{province}}{{city}}
			</view>
			<view class="location_name" v-else>
				定位信息错误
				<image style="width: 32rpx; height: 32rpx;vertical-align: bottom;margin-left: 10rpx;" src='../../static/images/txxxxx.png'
				 @tap="showLocationMsg = true"></image>
			</view>

			<view class="point_install" @tap="go_pointDisplay">
				寄件点显示设置 >>
			</view>

		</view>
		<!-- 定位错误说明 -->
		<template>
			<e-modal :visible.sync="showLocationMsg" @cancel="handleCancel">
				<view class="Location_Msg">
					<view class="">
						定位错误说明 ：<br>
						定位信息错误，请检查手机是否已打开“定位”功能、企业微信应用是否有“定位/位置”应用权限。
					</view>
					<image class="initial_close" src='../../static/images/close.png' @tap='showLocationMsg = false '>
					</image>
				</view>

			</e-modal>
		</template>

		<!-- 定位提醒 -->
		<template>
			<e-modal :visible.sync="showLocationReminder" @cancel="handleCancel">
				<view class="Location_Msg">
					<view class="Location_Reminder" style="padding-bottom: 20rpx;">
						定位提醒
						<image @tap="changeReminder" class='Location_Reminder_icon' :src=" location_notice == 1  ? require('../../static/images/2_btn_6@2x.png') : require('../../static/images/2_btn_5@2x.png') ">
						</image>

					</view>
					<image class="location_icon" src='../../static/images/location-icon.png'></image>
					<view class="location_name">{{province}}{{city}} </view>
					<view class="location_name" v-if="site_list.length > 0" style="  font-size: 24rpx;color: #777777; margin: 10rpx;margin-left: 60rpx;">
						以下为最近的寄件点，点击进入寄件 </view>

					<view class="pointList " v-if="site_list.length > 0">
						<view class="point-item" :class=" item.expired ? 'point-item-no': ''" v-for="(item, index) in site_list" :key='index'
						 @tap='pointChange(item)'>

							<view class="point-dq" v-if="item.expired">
								<image class='point-dqimg' src="../../static/images/jjd-dq.png"></image>
							</view>
							<view class="point-logo">
								<image class='point-logoimg' :src="item.site_pic_url || logo_url"></image>
							</view>


							<view class="point-name">
								<view>{{item.site_name}}</view>
							</view>

							<view class="distance_txt">
								{{item.distance}}
							</view>
						</view>
					</view>
					<view v-else style="    text-align: center; margin-bottom: 30rpx;margin-top: 20rpx;">

						该定位无最近寄件点
						<view class="point_install" @tap="go_pointDisplay" style="position: relative;display: block; margin-top: 10rpx;right: 0; ">
							（点击查看或设置寄件点显示）
						</view>

					</view>



					<image class="initial_close" src='../../static/images/close.png' @tap='showLocationReminder = false '></image>
				</view>

			</e-modal>
		</template>





		<!-- 寄件点 -->
		<view class="pointList margin-b140" v-if="DeliveryPointList.length > 0">
			<view class="point-item" :class=" item.expired ? 'point-item-no': ''" v-for="(item, index) in DeliveryPointList"
			 :key='index' @tap='pointChange(item)'>

				<view class="point-dq" v-if="item.expired">
					<image class='point-dqimg' src="../../static/images/jjd-dq.png"></image>
				</view>
				<view class="point-logo">
					<image class='point-logoimg' :src="item.site_pic_url || logo_url"></image>
				</view>


				<view class="point-name">
					<view>{{item.site_name}}</view>
				</view>

				<view class="distance_txt" v-if="item.distance">
					距离您{{item.distance}}
				</view>
			</view>
		</view>

		<view v-if="sceneFirst == ''" style=" text-align:  center; margin-top:  50px;color: #333;">
			暂无关联账号，请联系管理员添加关联
		</view>
		<view v-if="DeliveryPointList == '' && sceneFirst != ''" style=" text-align:  center; margin-top:  50px;color: #333;">
			该定位无最近寄件点
			<view class="point_install" @tap="go_pointDisplay" style="position: relative;display: block; margin-top: 10rpx;right: 0; ">
				（点击查看或设置寄件点显示）
			</view>
		</view>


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
								<radio value="1" checked="true" style="transform:scale(0.7);color: rgb(40, 130, 216)" />
								企业版
							</label>
							<label class="radio" @tap="Edition ='0'">
								<radio value="2" style="transform:scale(0.7);color: rgb(40, 130, 216)" />通用版
							</label>
						</radio-group>
					</view>

					<view class="uni-form-item uni-column" :class="inputUsername">
						<view class="title"> <text style="color: #e00;">*</text>授权账号</view>
						<input class="uni-input" placeholder='请输入快递猫账号' placeholder-class="placeholder" v-model="username ">
						<view v-if="username.length > 0" class='section-wrap-icon' @tap="username =''">&#xe6c6;</view>
						</input>

					</view>

					<view class="uni-form-item uni-column" :class="inputPassword">
						<view class="title"><text style="color: #e00;">*</text>密码</view>
						<input password class="uni-input" placeholder='请输入密码' placeholder-class="placeholder" v-model="password">
						<view v-if="password.length > 0" class='section-wrap-icon' @tap="password =''">&#xe6c6;</view>
						</input>

					</view>
					<!-- 	<view class="uni-form-item uni-column" :class="inputCompany">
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
 -->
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

		<!-- 初始弹框--选择关联--直接生成 -->
		<template>
			<e-modal :visible.sync="showInitialbox" @cancel="handleCancel" class="initial_box" width="680rpx">

				<view class="initial_bg">

					<view class="initial_btns initial_btn1" @tap="get_wx_work_auto_register()">
						我没有快递猫账号
						<view class="initial_msg">
							（点击自动生成账号）
						</view>
					</view>
					<view class="initial_btns initial_btn2" @tap=" showEmpower = true,showInitialbox = false ">
						我已有快递猫账号
						<view class="initial_msg">
							（点击关联已有账号）
						</view>
					</view>
				</view>
				<image class="initial_close" src='../../static/images/close.png' @tap='showInitialbox = false '></image>
			</e-modal>
		</template>



		<view class="showError" v-if="doShow">{{something}}</view>

		<!-- 月结账号弹出框- showHaveMouth -->
		<template>
			<e-modal :visible.sync="showHaveMouth" @cancel="showHaveMouth = false" width="680rpx">
				<view class="mouth_box">
					<view class="mouth_title">
						温馨提示
						<text class="closeIcon" @click.stop="showHaveMouth = false">&#xe9ee;</text>
					</view>
					<view class="mouth_msg">您的账号：{{userInfo.id}}</view>
					<view class="mouth_msg">初始密码：123456</view>
					<view class="mouth_msg">当前套餐：{{userInfo.name}}</view>
					<view class="mouth_msg">到期时间：{{userInfo.expired_time}}</view>
					<view class="mouth_btn1" @click.stop="showHaveMouth = false">
						我知道了
					</view>
				</view>


			</e-modal>
		</template>


		<!-- 无月结账号弹出框- showNoMouth -->
	<!-- 	<template>
			<e-modal :visible.sync="showNoMouth" @cancel="showNoMouth = false">
				<view class="mouth_box">
					<view class="mouth_title">
						温馨提示
						<text class="closeIcon" @click.stop="showNoMouth = false">&#xe9ee;</text>
					</view>
					<view class="mouth_msg2">当前选择的是无月结模式，寄件需预先
					<text style="color: #2882D8;" @click="goPay()">充值</text>哦~
					</view>
					<view class="btn_box">
						<view class="mouth_btn2  mouth_btn3" @click.stop="showNoMouth = false">
							稍后充值
						</view>
						<view class="mouth_btn2" @click="goPay()" >
							立即充值
						</view>
					</view>
				
				</view>

			</e-modal>
		</template> -->
		
		
		<template>
			<e-modal :visible.sync="showNoMouth" @cancel="showNoMouth = false">
				<view class="mouth_box">
					<view class="mouth_title">
						温馨提示
						<text class="closeIcon" @click.stop="showNoMouth = false">&#xe9ee;</text>
					</view>
					<view class="mouth_msg2">当前选择的是无月结模式，一键下单，高效上门收件，支持顺丰速运，京东快递，德邦快递，
					<text style="color: #2882D8;" @click="pointChange(DeliveryPointList[0])">立即寄件</text>~
					</view>
					<view class="btn_box">
						<view class="mouth_btn2  mouth_btn3" @click.stop="showNoMouth = false">
							关闭
						</view>
						<view class="mouth_btn2" @click="pointChange(DeliveryPointList[0])" >
							立即寄件
						</view>
					</view>
				
				</view>
		
			</e-modal>
		</template>
		
		
		<!-- 无内测资格  qualification-->
<!-- 		<template>
			<e-modal :visible.sync="qualification" @cancel="qualification = false" width="680rpx">
				<view class="mouth_box">
					<view class="mouth_title">
						温馨提示
						<text class="closeIcon" @click.stop="qualification = false">&#xe9ee;</text>
					</view>
					<view class="mouth_msg2">无月结处于内测阶段,如需体验请联系客服：<a href='tel:0592-5735632'>0592-5735632</a></view>
					<view class="mouth_btn1" @click="doCall()">
						<a href='tel:0592-5735632'>联系客服</a>
					</view>
				</view>
			</e-modal>
		</template> -->
		<!-- 无内测资格 -->





		<!-- 个人寄件 -->
		<dragBall></dragBall>

		<view class="bottom-box">
			<view :class='index0' @click.stop="selectHeader(0)">问题反馈</view>
			<view :class='index1' @click.stop="selectHeader(1)">我的包裹</view>
		</view>



	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	import dragBall from '../../components/geek-cat-dragball/drag_ball.vue'
	export default {

		onShow: function(options) {
			
			//修改高度
			uni.onWindowResize((res) => {
				this.getCurrentSwiperHeight('.bgimg');
			})

			//#ifdef H5


			this.getBanners() //获取banner广告

			uni.removeStorageSync('sceneFirst');

			//企业微信端寄件助手H5设置 打包时在h5的manifest.json配置中进行配置运行的路径/h5_send_work/
			// uni.setStorageSync('domain', 'http://d.kuaidimao.com'); //本地调试的


			let url = window.location.origin;
			// uni.setStorageSync('domain', url);

			//存openid
			let openId = window.location.href.indexOf('openid=') === -1;
			if (openId) {
				return;
			} else {
				let openid = window.location.href.split('openid=')[1].split('&')[0];
				uni.setStorageSync('openid', openid);
			}
			//存is_admin
			if (window.location.href.indexOf('is_admin=') === -1) {
				return
			} else {
				let is_admin = window.location.href.split('is_admin=')[1].split('&')[0];
				uni.setStorageSync('is_admin', is_admin);
			}
			if (window.location.href.indexOf('state=') === -1) {
				return
			} else {
				let state = window.location.href.split('state=')[1].split('#')[0];
				uni.setStorageSync('sceneFirst', state)
				if (uni.getStorageSync('sceneFirst') == '') {
					if (uni.getStorageSync('is_admin') == '1') {
						this.showInitialbox = true
					}
					return
				} else {
					this.getLocation() // 获取定位信息
				}

			}
			this.sceneFirst = uni.getStorageSync('sceneFirst')
			// //企业微信端寄件助手H5设置
			console.log('打印传入参数', uni.getStorageSync('openid'), uni.getStorageSync('is_admin'), uni.getStorageSync(
				'sceneFirst'))


			//#endif

			// if (this.once) {
			// 	//设置初始化参数
			// 	this.setFormData();
			// }




		},




		data() {
			return {
				qualification:false, //内测资格
				Isnomonth_company:false, //内测资格
				
				
				index0: 'bottom-box-left bottom-box-select',
				index1: 'bottom-box-right',

				sceneFirst: "", //有没有关联账号
				keyword: "",
				logo_url: require('../../static/images/jjd-icon.png'), //默认logo
				DeliveryPointList: [],
				showEmpower: false, //授权关联
				Edition: '1', //关联版本来源 1企业版 2通用版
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
				bannerList: [], //banner广告

				showInitialbox: false, //授权关联
				showLocationMsg: false, //定位错误说明
				showLocationReminder: false, //定位提醒


				//定位
				province: '', //省
				city: '', //市
				location_notice: ' ', //定位提醒，1提醒，0不提醒
				adminpop: ' ', //管理员弹窗
				site_list: '', //定位点提示展示的寄件点列表
				lat: '', //当前位置的纬度
				lng: '', //当前位置的经度

				swiperHeight: '', //滑动高度

				showHaveMouth: false, //展示设置完月结快递的弹框	
				showNoMouth: false, //展示无月结快递的弹框
				userInfo: {},







			}
		},
		components: {
			dragBall
		},
		methods: {
			
			doCall(){
					uni.makePhoneCall({
						phoneNumber: '0592-5735632' 
					});
			},
			//（判断公司是否支持无月结）
			get_probation(str) {
				let root = this;
				Http.post('get_nomonth_company', {}).then((res) => {
					if (res.data.success) {
						this.Isnomonth_company = true
					}else{
						this.Isnomonth_company = false
					}
					uni.setStorageSync('Isnomonth_company',this.Isnomonth_company)
				})
			
			},
			// 去充值页面
			goPay(){
				uni.navigateTo({
					url: '../Pay/Pay_details'
				})
			},
			
			//顶部菜单选择 0 问题反馈 1 我的包裹
			selectHeader(num) {
				if (num == 0) {
					this.index0 = 'bottom-box-left bottom-box-select';
					this.index1 = 'bottom-box-right';
					uni.navigateTo({
						url: './questionnaire'
					})
				}
				if (num == 1) {
					this.index0 = 'bottom-box-left';
					this.index1 = 'bottom-box-right bottom-box-select';
					//state=noSite 没有寄件点
					window.location.href =
						`${uni.getStorageSync('domain')}/h5_send_work/#/pages/checkExpress/checkExpress?state=noSite&sceneFirst=${uni.getStorageSync('sceneFirst')}&is_admin=${uni.getStorageSync('is_admin')}&openid=${uni.getStorageSync('openid')}`;
				}
			},
			// 获取内容高度
			getCurrentSwiperHeight(element) {
				setTimeout(() => {
					let query = uni.createSelectorQuery().in(this);
					query.select(element).boundingClientRect();
					query.exec((res) => {
						console.log('res--->', res);
						if (!res) { //如果没获取到，再调一次
							this.getCurrentSwiperHeight();
						} else {
							this.swiperHeight = res[0].height;
						}
					})
				}, 200)
			},


			getLocation() {

				let root = this;
				uni.showLoading({
					title: '加载中'
				});
				let doLocation = ''
				uni.getLocation({
					type: 'gcj02',
					success: function(res) {
						console.log('当前位置的经度：' + res.longitude);
						console.log('当前位置的纬度：' + res.latitude);
						root.lng = res.longitude //当前位置的经度
						root.lat = res.latitude //当前位置的纬度
						setTimeout(function() {
							root.getlocation_reminder()
							uni.hideLoading();
						}, 500);

					},
					fail: function(res) {
						setTimeout(function() {
							root.getlocation_reminder()
							uni.hideLoading();
						}, 500);
						console.log("获取经纬度失败", res)
						uni.showToast({
							title: '获取位置失败',
							icon: 'none',
							duration: 2000
						});
					}
				});
				// console.log('没进入');


				setTimeout(function() {
					// root.getlocation_reminder()
					uni.hideLoading();
				}, 2000);

			},

			//获取banner广告
			getBanners() {

				Http.get('ads', {
					source: '3',
					position: '1',
				}).then((res) => {
					if (res.data.success) {
						this.bannerList = res.data.data;
						if (this.bannerList && this.bannerList.banner.length > 0) {
							this.getCurrentSwiperHeight('.bgimg');
						}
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
			goBanner(item) {

				if (item.type == '1') {
					uni.navigateTo({
						url: '../bannerDetail/bannerDetail?url=' + item.url,
						success(res) {
							this.clickBanner(item.id);
						},
					})
				}
			},


			//条件搜索输入框
			keywordChange: function(e) {
				this.keyword = e.detail.value
				console.log('this.keyword', this.keyword)
			},
			//条件搜索-寄件点列表
			getPointList: function() {
				console.log('search.keyword', this.keyword)
				Http.get('sender_site_list', {
					state: uni.getStorageSync('sceneFirst'),
					keyword: this.keyword,
					openid: uni.getStorageSync('openid'),
					province: this.province,
					city: this.city,
					lat: this.lat,
					lng: this.lng,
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
				if (e.expired) {
					return
				} else {
					uni.setStorageSync('scene', e.p_uuid)
					console.log('寄件点参数--------', e.p_uuid)
					console.log('存储寄件点参数-----', uni.getStorageSync('scene'))
					// uni.redirectTo({
					// 	url: '../express/express'
					// })

					window.location.href =
						`${uni.getStorageSync('domain')}/h5_send_work/#/pages/express/express?state=${e.p_uuid}&sceneFirst=${uni.getStorageSync('sceneFirst')}&is_admin=${uni.getStorageSync('is_admin')}&openid=${uni.getStorageSync('openid')}`;
				}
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
					// company_name: root.company,
					// mobile: root.phone,
					// code: root.invitation,
					is_ent: root.Edition

				}
				console.log('授权信息传递', para)
				Http.post('bind_company_wc_app', para).then((res) => {
					if (res.data.success) {
						console.log('正确信息', res.data.message);
						uni.showModal({
							title: '提示',
							content: '授权成功',
						})
						uni.setStorageSync('sceneFirst', res.data.data.state)
						this.getLocation() // 获取定位信息
						this.getPointList() //获取初始列表
						this.showEmpower = false
						window.location.href =
							`${uni.getStorageSync('domain')}/h5_work_manage1?openid=${uni.getStorageSync('openid')}&is_admin=${uni.getStorageSync('is_admin')}&state=${uni.getStorageSync('sceneFirst')}`;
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
				// //公司名称验证
				// if (root.company == '' || root.company == null) {
				// 	this.showSomething('请先输入公司名称');
				// 	this.inputCompany = 'active';
				// 	return false;
				// } else {
				// 	this.inputCompany = '';
				// }

				// //联系电话验证
				// console.log('phone', root.phone);
				// console.log('tel', root.phone);
				// if ((root.phone == '' || root.phone == null)) {
				// 	this.showSomething('请先输入联系电话');
				// 	this.inputPhone = 'active';
				// 	return false;
				// }
				// // 手机正则 /^1[3456789]\d{9}$/ 固话正则 /^(\d3,4|\d{3,4}-)?\d{7,8}$/
				// if (root.phone != '' && root.phone != null) {
				// 	if ((root.phone).match(/^1[3456789]\d{9}$/) || (root.phone).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {
				// 		this.inputPhone = '';
				// 	} else {
				// 		this.showSomething('错误的联系电话');
				// 		this.inputPhone = 'active';
				// 		return false;
				// 	}
				// }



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



			//修改定位提示
			changeReminder() {
				if (this.location_notice == 0) {
					this.location_notice = 1
				} else {
					this.location_notice = 0
				}
				Http.post('wx_work_user_config', {
					openid: uni.getStorageSync('openid'),
					location_notice: this.location_notice,
				}).then((res) => {
					if (res.data.success) {
						console.log(res.data.data.location_notice)

						uni.showToast({
							title: this.location_notice == 1 ? '定位提醒已开启' : '定位提醒已关闭',
							icon: 'none',
							duration: 2000
						});
					}
				})


			},

			//获取微信定位接口
			getlocation_reminder(longitude, latitude) {
				Http.get('location_reminder', {
					openid: uni.getStorageSync('openid'),
					lat: this.lat,
					lng: this.lng,
					state: uni.getStorageSync('sceneFirst'),
					is_admin: uni.getStorageSync('is_admin'),
				}).then((res) => {
					if (res.data.success) {
						if (res.data.data.address.province != null || res.data.data.address.province != '') {
							this.province = res.data.data.address.province //省
							this.city = res.data.data.address.city //市
						}

						this.location_notice = res.data.data.location_notice, //是否开启定位提醒
						this.adminpop = res.data.data.pop, //管理员弹窗
						this.site_list = res.data.data.site_list //定位点提示展示的寄件点列表
						uni.setStorageSync('kdm_qyb_token', res.data.data.token);
						uni.setStorageSync('is_ent', res.data.data.is_ent);
						if (this.location_notice == 1) {
							this.showLocationReminder = true
						}
						this.get_probation() //判断公司是否支持无月结



						
						console.log('isMouth_code',uni.getStorageSync('isMouth_code') == false)
						
						// 通过设置月结无月结账后首次进来之后 区别判断弹框 isMouth_code true 月结， false无月结
						if (uni.getStorageSync('isMouth_code') == 2  ) {
							this.userInfo = uni.getStorageSync('userInfo')
							this.showHaveMouth = true
							uni.removeStorageSync('isMouth_code')
						}  
						if (uni.getStorageSync('isMouth_code') == 1  ) {
							this.showNoMouth = true
							// if(this.Isnomonth_company){
							// 	this.showNoMouth = true
							// }else{
							// 	this.qualification = true
							// }
							uni.removeStorageSync('isMouth_code')
						}


					}
					this.getPointList()



				})
			},
			//寄件点显示设置
			go_pointDisplay() {
				uni.navigateTo({
					url: '../express/pointDisplay',
				})
			},

			//去管理员页面
			go_Management() {
				if (uni.getStorageSync('is_admin') == 1) {
					uni.navigateTo({
						url: '../Management/Management',
					})
				} else {
					uni.showToast({
						title: '无管理员权限不可进入',
						icon: 'none',
						duration: 2000
					})
				}
			},

			//（点击自动生成账号）
			get_wx_work_auto_register() {
				let root = this;
				Http.get('wx_work_auto_register', {
					openid: uni.getStorageSync('openid'),
				}).then((res) => {
					if (res.data.success) {
						console.log('正确信息', res.data.message);
						uni.showModal({
							title: '提示',
							content: '生成账号成功',
						})
						// uni.setStorageSync('userInfo', res.data.data )
						uni.setStorageSync('sceneFirst', res.data.data.state)
						uni.setStorageSync('kdm_qyb_token', res.data.data.token);
						this.sceneFirst = uni.getStorageSync('sceneFirst')
						// this.getLocation() // 获取定位信息
						// this.getPointList() //获取初始列表
						this.showEmpower = false
						this.showInitialbox = false

						uni.navigateTo({
							url: '/pages/Set/initial_set',
						})
					} else {
						console.log('错误信息', res.data.message);
						uni.showModal({
							title: '提示',
							content: res.data.message,
							confirmText: '去关联',
							success: function(res) {
								if (res.confirm) {
									console.log('用户点击确定');
									root.showInitialbox = false
									root.showEmpower = true
								} else if (res.cancel) {
									console.log('用户点击取消');
								}
							}
						})

					}
				})

			}



		}
	}
</script>


<style>
	page {
		width: 100%;
		height: 100%;
		font-family: '微软雅黑';
		background-color: #fff;
		/* overflow-x: hidden; */
	}

	.wrap-search {
		width: 100%;
		height: 120rpx;
		background: #fff;
		border-radius: 20rpx 20rpx 0px 0px;
		z-index: 9;
		position: relative;
		top: -20rpx;
		padding-bottom: 10rpx;
	}



	.section {
		width: 570rpx;
		border: solid 1px #cccccc;
		display: flex;
		height: 80rpx;
		line-height: 80rpx;
		justify-content: space-between;
		font-size: 16px;
		color: #ffffff;
		border-radius: 20rpx;
		display: inline-block;
		margin: 40rpx 0 0 25rpx;
		padding-left: 30rpx;

	}

	.install_icon {
		display: inline-block;
		width: 84rpx;
		height: 84rpx;
		bottom: -6rpx;
		padding-left: 20rpx;


	}








	.section-wrap {
		border-radius: 20px;
		border: 1px solid #ffffff;
		flex-shrink: 1;
		display: flex;
		height: 93%;
		background-color: #ffffff;
	}

	.search-btn {
		font-weight: bold;
		letter-spacing: 2px;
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

	.section-wrap-input {
		flex-shrink: 1;
		width: 540rpx;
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
		/* height: 300rpx; */
		/* 	padding: 10px; */
	}

	.bgimg {
		width: 100%;
		height: auto;
	}

	.pointList {
		display: flex;
		flex-wrap: wrap;
		padding: 0 25rpx;
		justify-content: space-between;
		overflow-x: hidden;
	}

	.point-item {
		width: 335rpx;
		height: 120rpx;
		line-height: 120rpx;
		background-color: #f4f4f4;
		border-radius: 10px;
		margin-bottom: 10px;
		position: relative;


	}

	.point-item-no .point-logoimg,
	.point-item-no .point-name {
		opacity: 0.5;
	}

	.point-dqimg {
		width: 90rpx;
		height: 90rpx;
		position: absolute;
		right: 0;
		opacity: 1;
		z-index: 8;
	}

	.distance_txt {
		position: absolute;
		z-index: 5;
		font-size: 20rpx;
		line-height: 20rpx;
		bottom: 12rpx;
		right: 12rpx;
		color: #999999;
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
		font-size: 24rpx;
		color: #666666;
		width: 220rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.Location_Msg .point-name {
		width: 330rpx;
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

	.location-box {

		position: relative;
		margin-bottom: 30rpx;
	}

	.location_icon {
		width: 30rpx;
		height: 32rpx;
		display: inline-block;
		margin-left: 25rpx;
		vertical-align: middle;
	}

	.location_name {
		font-size: 26rpx;
		color: #999999;
		display: inline-block;
		margin-left: 8rpx;
	}

	.point_install {
		color: #2882d8;
		font-size: 26rpx;
		display: inline-block;
		position: absolute;
		top: 5px;
		right: 10px;
	}

	.initial_box .initial_bg {
		width: 680rpx;
		height: 600rpx;
		background: url(../../static/images/initial_bg.png) center no-repeat;
		background-size: 100% 100%;
		text-align: center;
		position: relative;
	}

	.initial_btns {
		width: 520rpx;
		height: 130rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		margin: 0 auto;
		position: relative;
		color: #ffffff;
		font-size: 30rpx;
		line-height: 80rpx;
	}

	.initial_btn1 {

		top: 220rpx;
	}

	.initial_btn2 {
		top: 270rpx;
	}

	.initial_msg {
		color: #ffffff;
		opacity: 0.5;
		font-size: 24rpx;
		line-height: 20rpx;
	}

	.initial_close {
		width: 70rpx;
		height: 70rpx;
		position: absolute;
		bottom: -100rpx;
		left: 305rpx;
	}

	.install_reminder {
		position: absolute;
		background-color: rgba(0, 0, 0, 1);
		color: #ffffff;
		font-size: 26rpx;
		width: 430rpx;
		left: -330rpx;
		top: 110rpx;
		padding: 15rpx;
		box-sizing: border-box;
		text-align: left;
		border-radius: 10rpx;
		z-index: 9;
	}

	.install_reminder:after {
		content: "";
		display: block;
		width: 0px;
		height: 0px;
		border: 16rpx solid transparent;
		border-bottom-color: rgba(0, 0, 0, 1);
		position: absolute;
		top: -30rpx;
		left: 87%;

	}

	.install_konw {
		background-color: #FFFFFF;
		color: #2882d8;
		width: 130rpx;
		text-align: center;
		float: right;
		margin-top: 12rpx;
		height: 50rpx;
		line-height: 50rpx;
		border-radius: 10rpx;
	}

	.Location_Msg {
		color: #333;
		padding: 30rpx;
		font-size: 32rpx;
		position: relative;
	}

	.Location_Msg .initial_close {
		left: 45%;
	}

	.Location_Msg .point-logo {
		margin: 20rpx 20rpx;
	}

	.Location_Msg .point-item {
		width: 100%;
		height: 100rpx;
		line-height: 100rpx;
	}

	.Location_Reminder {
		color: #333;
		padding-left: 30rpx;
		font-size: 30rpx;
	}

	.Location_Reminder_icon {
		width: 68rpx;
		height: 40rpx;
		vertical-align: bottom;
		margin-left: 20rpx;
	}

	.bottom-box {
		position: fixed;
		bottom: 40rpx;
		display: flex;
		justify-content: center;
		width: 100%;
		height: 28px;
		background: white;
		padding-top: 5px;
		padding-bottom: 5px;
	}

	.bottom-box-left {
		min-width: 150px;
		line-height: 28px;
		text-align: center;
		color: #2882d8;
		border-top: 1rpx solid #2882d8;
		border-left: 1rpx solid #2882d8;
		border-bottom: 1rpx solid #2882d8;
		border-top-left-radius: 4px;
		border-bottom-left-radius: 4px;
	}

	.bottom-box-right {
		min-width: 150px;
		line-height: 28px;
		text-align: center;
		color: #2882d8;
		border-top: 1rpx solid #2882d8;
		border-right: 1rpx solid #2882d8;
		border-bottom: 1rpx solid #2882d8;
		border-top-right-radius: 4px;
		border-bottom-right-radius: 4px;
	}

	.bottom-box-select {
		background: #2882d8;
		color: white;
		border-top: 1rpx solid #2882d8;
		border-left: 1rpx solid #2882d8;
		border-bottom: 1rpx solid #2882d8;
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
	.btn_box{
		display: flex;
		justify-content:space-around;
	}
	.mouth_btn2{
		width: 250rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		color: #ffffff;
		font-weight: bold;
		margin: 40rpx 0;
	}
	.mouth_btn3{
		background-color:#dddddd;
	}
	.margin-b140{
		padding-bottom: 140rpx;
	}
</style>

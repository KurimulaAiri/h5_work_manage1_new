/**
* @Company 厦门流通宝科技有限公司
* @author jzm
* @date 2020/09/29
* @Description:企业微信寄件点选择页
*/
<template>
	<view>

		<view class="warp_bg">
			<!-- 定位--管理设置 -->
			<view class="flex">
				<view class="location-box" v-if="sceneFirst != ''">
					<view class='location_icon'>&#xe633;</view>
					<view class="location_name" v-if="location_notice == '1' || site_display =='2' ">
						{{province}}{{city}}
					</view>
					<view class="location_name" v-else>
						暂无定位信息
					</view>
				</view>
				<view class="install_box">
					<view class='install_icon' @tap="go_Management();Event_track('6')">
						<image src='../../static/images/install_icon_new.png'></image>
					</view>
					<view class="install_reminder" v-if="adminpop == true">
						企业管理入口<br>
						进入管理后台，支持快递公司设置、寄件点管理、云打印机设置等
						<view class="install_konw" @tap="adminpop = false">
							我知道了
						</view>
					</view>
				</view>

			</view>


			<view class="tab_warp">
				<view class="tab_items">
					<view class="tab_item" :class="onTab == '1' ? 'blod' :''" @tap="onTab = '1'">
						寄件点
					</view>
					<view class="tab_item" @click.stop="selectHeader(1);Event_track('9')">
						我的包裹
					</view>
					<view class="tab_item" :class="onTab == '3' ? 'blod' :''" @tap="onTab = '3'">
						其他服务
					</view>
				</view>
				<view class="set_up" @tap="go_pointDisplay()">
					设置<view class='location_icon'>&#xe9a6;</view>
				</view>
			</view>

		</view>

		<view class="tab" v-if="onTab=='1'">
			<!-- 搜索框 -->
			<view class='section'>
				<view class='section-wrap'>
					<view class='section-wrap-icon' style=" font-weight: 600;" @tap='getPointList()'>&#xe9a1;</view>
					<input class='section-wrap-input' placeholder='请输入寄件点名称' placeholder-class="placeholder"
						@input='keywordChange' confirm-type="search" @confirm="getPointList();Event_track('5')"
						v-model="keyword"></input>
					<view v-if="keyword.length > 0" class='section-wrap-icon' @tap="keyword =''">&#xe6c6;</view>
				</view>
			</view>

			<!-- 寄件点 -->
			<view class="pointList margin-b140" v-if="DeliveryPointList.length > 0">
				<view class="point-item" :class=" item.expired ? 'point-item-no': ''" v-for="(item, index) in DeliveryPointList"
					:key='index' @tap='pointChange(item)'>

					<view class="point-dq" v-if="item.expired">
						<image class='point-dqimg' src="../../static/images/jjd-dq.png"></image>
					</view>
					<view class="point-name">{{item.site_name}}</view>
					<view class="distance_txt" :style="item.distance?'opacity: 1' : 'opacity: 0'">
						<view class='distance_icon'>&#xe9ca;</view>{{item.distance}}
					</view>
					<img class='point-logoimg' :src="item.site_pic_url || logo_url"></img>
				</view>
			</view>

			<view v-if="sceneFirst == ''" style=" text-align:  center; margin:  50rpx;color: #333;">
				暂无关联账号，请联系管理员添加关联
			</view>
			<view v-if="DeliveryPointList == '' && sceneFirst != ''"
				style=" text-align:  center; margin-top:  50px;color: #333;">
				该定位无最近寄件点
				<view class="point_install" @tap="go_pointDisplay"
					style="position: relative;display: block; margin-top: 10rpx;right: 0; ">
					（点击查看或设置寄件点显示）
				</view>
			</view>

			<!-- 定位提醒 -->
			<template>
				<e-modal :visible.sync="showLocationReminder" @cancel="handleCancel">
					<view class="Location_Msg">
						<view class="Location_Reminder" style="padding-bottom: 20rpx;">
							定位提醒
							<image @tap="changeReminder" class='Location_Reminder_icon'
								:src=" location_notice == 1  ? require('../../static/images/2_btn_6@2x.png') : require('../../static/images/2_btn_5@2x.png') ">
							</image>

						</view>
						<image class="location_icon" src='../../static/images/location-icon.png'></image>
						<view class="location_name">{{province}}{{city}} </view>
						<view class="location_name" v-if="site_list.length > 0"
							style="  font-size: 24rpx;color: #777777; margin: 10rpx;margin-left: 0rpx;display: block;">
							以下为最近的寄件点，点击进入寄件 </view>

						<view class="pointList" v-if="site_list.length > 0">
							<view class="point-item" :class=" item.expired ? 'point-item-no': ''" v-for="(item, index) in site_list"
								:key='index' @tap='pointChange(item)'>

								<view class="point-dq" v-if="item.expired">
									<image class='point-dqimg' src="../../static/images/jjd-dq.png"></image>
								</view>
								<view class="point-logo">
									<image class='point-logoimg' :src="item.site_pic_url || logo_url2"></image>
								</view>
								<view class="point-name">
									<view>{{item.site_name}}</view>
								</view>
								<view class="distance_txt">
									<view class='distance_icon'>&#xe9ca;</view>{{item.distance}}
								</view>
							</view>
						</view>
						<view v-else style="    text-align: center; margin-bottom: 30rpx;margin-top: 20rpx;">

							该定位无最近寄件点
							<view class="point_install" @tap="go_pointDisplay"
								style="position: relative;display: block; margin-top: 10rpx;right: 0; ">
								（点击查看或设置寄件点显示）
							</view>

						</view>
						<image class="initial_close" src='../../static/images/close.png' @tap='showLocationReminder = false '>
						</image>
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
							<div class="uni-modal__btn uni-modal__btn_default"
								style="color: rgb(0, 0, 0);border-right: 1px solid #d5d5d6;" @tap='formReset()'>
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
						<view class=" initial_btn2" @tap=" showEmpower = true,showInitialbox = false ;Event_track('2')">
							我已有快递猫账号
						</view>
					</view>
					<image class="initial_close" src='../../static/images/close.png' @tap='showInitialbox = false '></image>
				</e-modal>
			</template>

			<view class="showError" v-if="doShow">{{something}}</view>

		</view>

		<view class="tab" v-if="onTab=='3'">
			<view>
				<view class="other_items">
					<view class='other_item other_item_1' v-if="isAdmin == 1 || personalSend == 1"
						@click.stop="selectHeader(2);Event_track('8')">
						<view class="tit">私人寄件</view>
						<view class="msg">对私非对公寄件</view>
						<image @click.stop="changePersonalSend" class='personal_change' v-if="isAdmin == 1"
							:src=" personalSend == 1  ? require('../../static/images/other-open.png') : require('../../static/images/other-close.png') ">
						</image>
					</view>
					<view class='other_item other_item_2' @click.stop="selectHeader(0);Event_track('10')">
						<view class="tit">问题反馈</view>
						<view class="msg">反馈对产品或服务的使用体验</view>
					</view>
				</view>
			</view>
		</view>


		<!--banner广告-->
		<view class="wrap-banner" :style="[{height: swiperHeight+ 'px'}]">
			<swiper class="swiper" circular="true" indicator-dots="true" autoplay="true" indicator-active-color="#ffffff"
				indicator-color="rgba(255, 255, 255, .3)" :style="[{height: swiperHeight+ 'px'}]">
				<!--#ifdef MP-ALIPAY || H5 -->
				<swiper-item v-for="item in bannerList.banner" :key='item.value'>
					<img :src="item.value" class='bgimg' @click="goBanner(item)" :data-url='item.url' />
				</swiper-item>
				<!--  #endif -->
			</swiper>
		</view>
		<!--banner广告-->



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

			let userObj = this.getQuery(window.location.href)


			//存openid
			// let openId = window.location.href.indexOf('openid=') === -1;
			if (userObj.openid == '') {
				// return;
			} else {
				// let openid = window.location.href.split('openid=')[1].split('&')[0];
				uni.setStorageSync('openid', userObj.openid);
			}
			//存is_admin
			if (userObj.is_admin == '') {
				// return
			} else {
				// let is_admin = window.location.href.split('is_admin=')[1].split('&')[0];
				uni.setStorageSync('is_admin', userObj.is_admin);
				this.isAdmin = userObj.is_admin
			}
			uni.setStorageSync('sceneFirst', userObj.state)
			if (uni.getStorageSync('sceneFirst') == '') {
				if (uni.getStorageSync('is_admin') == '1') {
					this.showInitialbox = true
				}
				return
			} else {
				this.get_wx_work_user_config() //获取企业微信寄件点设置
			}
			this.sceneFirst = uni.getStorageSync('sceneFirst')
			// //企业微信端寄件助手H5设置
			console.log('打印传入参数', uni.getStorageSync('openid'), uni.getStorageSync('is_admin'), uni.getStorageSync(
				'sceneFirst'))


			//#endif

		},
		data() {
			return {
				personalSend: '', //管理员是否开启私人寄件
				isAdmin: '0', //是不是管理员
				onTab: '1',
				qualification: false, //内测资格
				Isnomonth_company: false, //内测资格
				sceneFirst: "", //有没有关联账号
				keyword: "",
				logo_url: require('../../static/images/jjd-img.png'), //默认logo
				logo_url2: require('../../static/images/jjd-icon.png'), //默认logo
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
				site_display: ' ', //定位寄件点显示
				location_notice: ' ', //定位提醒，1提醒，0不提醒
				adminpop: ' ', //管理员弹窗
				site_list: '', //定位点提示展示的寄件点列表
				lat: '', //当前位置的纬度
				lng: '', //当前位置的经度
				swiperHeight: '', //滑动高度
			}
		},
		components: {
			dragBall
		},
		methods: {
			//修改定位提示
			changePersonalSend() {
				var root = this
				let msg = ''
				if (root.personalSend == 2) {
					root.personalSend = 1
					msg = '开启显示后，员工可通过该模块下私件'
				} else {
					root.personalSend = 2
					msg = '隐藏后，该模块对所有员工不可见'
				}
				uni.showModal({
					title: '提示',
					content: msg,
					success: function(res) {
						Http.post('setPersonalSendStatus', {
							state: uni.getStorageSync('sceneFirst'),
							status: root.personalSend,
							openid: uni.getStorageSync('openid'),
						}).then((res) => {
							if (res.data.success) {
								console.log(res.data.data)
							}
						})
					}
				})

			},
			//封装函数可重复调用
			getQuery(url) {
				// console.log('url----',url)
				let obj = {}
				url = url.replace('#/', '')
				url.split('?')[1].split('&').forEach(item => {
					obj[item.split('=')[0]] = item.split('=')[1]
				})
				return obj
			},

			//记录点击
			Event_track(num) {
				//点击位置，1我没有账号，2我已有账号，3跳过，4保存，5搜索框，6小人，7寄件点显示，8私人寄件，9问题反馈，10我的包裹
				Http.get('event_tracking', {
					openid: uni.getStorageSync('openid'),
					position: num
				}).then((res) => {
					if (res.data.success) {
						console.log(res.data.data)
					}
				})
			},
			//获取企业微信寄件点设置
			get_wx_work_user_config() {
				var root = this
				Http.get('wx_work_user_config', {
					openid: uni.getStorageSync('openid'),
				}).then((res) => {
					if (res.data.success) {
						if (res.data.data.site_display == '2' || res.data.data.location_notice == '1') {
							root.site_display = res.data.data.site_display
							root.getLocation() // 获取定位信息
						} else {
							root.getlocation_reminder()
						}
					}
				})
			},
			doCall() {
				uni.makePhoneCall({
					phoneNumber: '0592-5735632'
				});
			},
			//（判断公司是否支持无月结）
			get_pro(str) {
				let root = this;
				Http.post('get_nomonth_company', {}).then((res) => {
					if (res.data.success) {
						this.Isnomonth_company = true
					} else {
						this.Isnomonth_company = false
					}
					uni.setStorageSync('Isnomonth_company', this.Isnomonth_company)
				})

			},
			// 去充值页面
			goPay() {
				uni.navigateTo({
					url: '../Pay/Pay_details'
				})
			},

			//顶部菜单选择 0 问题反馈 1 我的包裹
			selectHeader(num) {
				if (num == 0) {
					uni.navigateTo({
						url: './questionnaire'
					})
				}
				if (num == 1) {
					//state=noSite 没有寄件点
					window.location.href =
						`${uni.getStorageSync('domain')}/h5_send_work/#/pages/checkExpress/checkExpress?state=noSite&sceneFirst=${uni.getStorageSync('sceneFirst')}&is_admin=${uni.getStorageSync('is_admin')}&openid=${uni.getStorageSync('openid')}&timestamp=${Date.now()}`;
				}
				if (num == 2) {
					uni.redirectTo({
						url: '../bannerDetail/bannerDetail?url=' + 'https://www.kuaidimao.com/h5_common/'
					})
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

						this.DeliveryPointList = res.data.data.site_list
						this.personalSend = res.data.data.personal_send_status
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

					window.location.href =
						`${uni.getStorageSync('domain')}/h5_send_work/#/pages/express/express?state=${e.p_uuid}&sceneFirst=${uni.getStorageSync('sceneFirst')}&is_admin=${uni.getStorageSync('is_admin')}&openid=${uni.getStorageSync('openid')}&timestamp=${Date.now()}`;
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
						this.get_pro() //判断公司是否支持无月结
						console.log('isMouth_code', uni.getStorageSync('isMouth_code') == false)
					}
					this.getPointList()
				})
			},
			//寄件点显示设置
			go_pointDisplay() {
				this.Event_track('7')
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
			//（点击分配套餐）
			get_probation(str) {
				let root = this;
				Http.post('probation', {
					openid: uni.getStorageSync('openid'),
					is_nomonth: '1', //是否无月结 1 是 0 否
				}).then((res) => {
					if (res.data.success) {
						console.log('正确信息', res.data.message);
						// Http.put('wxa_pic', {
						// 	id: this.SetData.id,
						// 	month_select: 2,
						// }).then((res) => {
						// }).catch(() => {});
						uni.setStorageSync('userInfo', res.data.data)
						uni.navigateTo({
							url: '/pages/Set/express_set',
						})
					} else {
						console.log('错误信息', res.data.message);
						uni.showModal({
							title: '提示',
							content: res.data.message,
							confirmText: '确定',
							success: function(res) {
								if (res.confirm) {
									console.log('用户点击确定');
								} else if (res.cancel) {
									console.log('用户点击取消');
								}
							}
						})

					}
				})
			},
			//（点击自动生成账号）
			get_wx_work_auto_register() {
				let root = this;
				this.Event_track('1')
				Http.get('wx_work_auto_register', {
					openid: uni.getStorageSync('openid'),
				}).then((res) => {
					if (res.data.success) {
						console.log('正确信息', res.data.message);
						uni.showModal({
							title: '提示',
							content: '生成账号成功',
						})
						uni.setStorageSync('sceneFirst', res.data.data.state)
						uni.setStorageSync('kdm_qyb_token', res.data.data.token);
						this.sceneFirst = uni.getStorageSync('sceneFirst')
						this.showEmpower = false
						this.showInitialbox = false
						this.get_probation()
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
		background-color: #FAFAFA;
		/* overflow-x: hidden; */
	}

	.warp_bg {
		width: 100%;
		height: 500rpx;
		padding: 20rpx 38rpx;
		box-sizing: border-box;
		background: linear-gradient(180deg, #409DFD 0%, #FAFAFA 100%);
	}

	.flex {
		display: flex;
		align-items: center;
		justify-content: space-between;
		flex-direction: row;
	}


	.location_icon {
		width: 30rpx;
		height: 32rpx;
		display: inline-block;
		/* vertical-align: middle; */
		font-family: iconfont;
		color: #FFFFFF;
	}

	.location_name {
		font-size: 26rpx;
		color: #FFFFFF;
		display: inline-block;
		margin-left: 10rpx;
	}

	.install_box {
		position: relative;
	}

	.install_icon image {
		width: 74rpx;
		height: 74rpx;
		cursor: pointer;
	}

	.install_reminder {
		position: absolute;
		background-color: rgba(0, 0, 0, 1);
		color: #ffffff;
		font-size: 26rpx;
		width: 430rpx;
		left: -350rpx;
		top: 90rpx;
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

	.tab_warp {
		display: flex;
		padding-top: 50rpx;
		color: #FFFFFF;
		justify-content: space-between;
		align-items: center;
	}

	.tab_items {
		display: flex;
	}

	.tab_item {
		padding: 0 20rpx;
		font-size: 30rpx;
		letter-spacing: 1px;
		cursor: pointer;
	}

	.tab_item.blod {
		font-weight: bold;
	}

	.set_up {
		font-size: 26rpx;
		cursor: pointer;
	}

	.tab {
		margin-top: -270rpx;
	}

	.section {
		width: 674rpx;
		height: 68rpx;
		line-height: 68rpx;
		font-size: 13px;
		color: #ffffff;
		border-radius: 32rpx;
		margin: 0rpx 38rpx 40rpx 38rpx;
	}

	.section-wrap {
		border-radius: 34rpx;
		flex-shrink: 1;
		display: flex;
		height: 100%;
		background-color: #F5F5F5;
		align-items: center;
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
		color: #999999;
		font-size: 12px;
	}

	.placeholder {
		color: #999999;
		font-size: 14px;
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



	.pointList {
		display: flex;
		flex-wrap: wrap;
		padding: 0 25rpx;
		justify-content: start;
		/* overflow-x: hidden; */
	}

	.point-item {
		width: 338rpx;
		height: 287rpx;
		background: #FFFFFF;
		border-radius: 20rpx;
		margin-bottom: 30rpx;
		position: relative;
		margin-right: 26rpx;
		box-shadow: 3rpx 5rpx 18rpx 8rpx rgba(0, 0, 0, 0.1);
		padding: 30rpx 34rpx;
		box-sizing: border-box;
	}

	.point-item:nth-child(2n) {
		margin: 0;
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

	.point-name {
		display: inline-block;
		vertical-align: top;
		font-size: 32rpx;
		color: #121314;
		width: 252rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		padding-bottom: 10rpx;
	}

	.distance_txt {
		font-size: 24rpx;
		color: #999999;
		padding-bottom: 26rpx;
	}

	.distance_icon {
		font-family: iconfont;
		font-size: 28rpx;
		display: inline-block;
		vertical-align: middle;
	}

	.point-logoimg {
		width: auto;
		max-width: 260rpx;
		height: 110rpx;
		max-height: 150rpx;
		display: block;
		margin-left: 12rpx;
	}

	.wrap-banner {
		width: 690rpx;
		position: relative;
		margin: 0 auto;
		/* 	padding: 10px; */
	}

	.bgimg {
		width: 100%;
		height: auto;
		border-radius: 20rpx;
		overflow: hidden;
	}

	.Location_Msg {
		color: #333;
		padding: 30rpx;
		font-size: 32rpx;
		position: relative;
	}

	.Location_Reminder {
		color: #333;
		font-size: 30rpx;
	}

	.Location_Reminder_icon {
		width: 68rpx;
		height: 40rpx;
		vertical-align: bottom;
		margin-left: 20rpx;
	}

	.Location_Msg .initial_close {
		left: 45%;
	}

	.Location_Msg .location_name {
		color: #2882D8;
		vertical-align: top;
	}

	.Location_Msg .point-item {
		width: 100%;
		height: 110rpx;
		line-height: 100rpx;
		margin-right: 0 !important;
		margin-bottom: 30rpx !important;
		padding: 0;
	}

	.Location_Msg .point-logo {
		width: 74rpx;
		height: 74rpx;
		display: inline-block;
		margin: 20rpx 20rpx;
	}

	.Location_Msg .point-logoimg {
		width: 74rpx;
		height: 74rpx;
	}

	.Location_Msg .point-name {
		width: 330rpx;
		font-size: 24rpx;
		color: #373e52;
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

	.point_install {
		color: #3874c7;
		font-size: 26rpx;
		display: inline-block;
		position: absolute;
		top: 5px;
		right: 10px;
	}

	.initial_box .initial_bg {
		width: 680rpx;
		height: 434rpx;
		background: url(../../static/images/initial_bg.png) center no-repeat;
		background-size: 100% 100%;
		text-align: center;
		position: relative;
		border-radius: 20rpx;
		margin: 0 auto;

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
		position: relative;
		top: 250rpx;
		opacity: 0.5;
		font-size: 24rpx;
		line-height: 20rpx;
		color: #2882d8;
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

	.mouth_msg2 a {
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

	.mouth_btn1 a {
		color: #ffffff;
		text-decoration: none;
	}

	.btn_box {
		display: flex;
		justify-content: space-around;
	}

	.mouth_btn2 {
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

	.mouth_btn3 {
		background-color: #dddddd;
	}

	.margin-b140 {
		padding-bottom: 40rpx;
	}

	.other_tit {
		font-size: 30rpx;
		color: #333333;
		font-weight: bold;
		margin-left: 25rpx;
		margin-bottom: 25rpx;
	}

	.other_items {
		display: flex;
		margin: 0 25rpx;
		justify-content: space-between;
	}

	.other_item {
		width: 338rpx;
		height: 160rpx;
		background: #FFFFFF no-repeat;
		border-radius: 10rpx;
		padding: 30rpx 25rpx;
		box-sizing: border-box;
		color: #257CFC;
		font-size: 34rpx;
		letter-spacing: 1px;
		margin-bottom: 30rpx;
		position: relative;
		z-index: 1;
	}

	.other_item .tit {
		padding-left: 50rpx;
		padding-bottom: 10rpx;
	}

	.other_item .msg {
		font-size: 24rpx;
		color: #000000;
		opacity: 0.5;
	}

	.other_item_1 {
		background-image: url(../../static/images/other-icon1.png);
		background-size: 40rpx;
		background-position-x: 24rpx;
		background-position-y: 34rpx;

	}

	.other_item_2 {
		background-image: url(../../static/images/other-icon2.png);
		background-size: 40rpx;
		background-position-x: 24rpx;
		background-position-y: 34rpx;
	}

	.personal_change {
		width: 68rpx;
		height: 40rpx;
		vertical-align: bottom;
		position: absolute;
		right: 30rpx;
		bottom: 40rpx;
		z-index: 9999;
		cursor: pointer;
	}
</style>
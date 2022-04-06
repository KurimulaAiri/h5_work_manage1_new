/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/18
* @Description:查包裹
*/
<template>
	<view>
		<!--顶部菜单及搜索框-->
		<view class='header'>
			<!--banner广告-->
			<view class="banner_view" v-if="bannerList.banner != ''" @click="goBanner(bannerList)">
				<image class="banner_img"
					:src="JSON.parse(JSON.stringify(bannerList.banner[0] == undefined ? '' : bannerList.banner[0].value))">
				</image>
			</view>
			<!--banner广告-->
			<!-- 	<view class='header-top'>
				<view :class='index0' @click.stop="selectHeader(0)">我的包裹</view>
				<view :class='index1' @click.stop="selectHeader(1)">查询包裹</view>
			</view> -->
			<view class="search_tip" v-if="headerIndex==0">默认显示最近一个月，更多包裹可通过搜索查询</view>
			<view class='header-bottom' v-if="headerIndex == 0" @click='goExpressSearch()'>
				<view class='header-bottom-box'>
					<text class='header-bottom-search'>&#xe6d8;</text>
					<view class='header-bottom-searchorder'>
						<text v-if="clickTab === '0'">共查询到{{totalOrder}}条信息</text>
						<text v-if="clickTab === '1'">共查询到{{totalOrder}}条信息</text>
						<text v-if="clickTab === '2'">共查询到{{totalOrder}}条信息</text>
						<text v-if="clickTab === '3'">共查询到{{totalOrder}}条信息</text>
						<text v-if="clickTab === '4'">共查询到{{totalOrder}}条信息</text>
					</view>
				</view>
			</view>
			<view class="top-menu" v-if="headerIndex == 0">
				<view :class="clickTab === '0' ? 'click-tab' : 'unClick-tab'" @click="getAllOrderList()">全部</view>
				<view :class="clickTab === '1' ? 'click-tab' : 'unClick-tab'" @click="getLsList()">待打印</view>
				<view :class="clickTab === '2' ? 'click-tab' : 'unClick-tab'" @click="getQjList()">待揽件</view>
				<view :class="clickTab === '3' ? 'click-tab' : 'unClick-tab'" @click="getQsList()">已揽件</view>
				<view :class="clickTab === '4' ? 'click-tab' : 'unClick-tab'" @click="getCancelList()">已签收</view>
			</view>
		</view>
		<!--顶部菜单及搜索框-->
		<!-- 我的包裹 -->
		<!--  #ifdef MP-WEIXIN || MP-ALIPAY-->
		<view class="page-list" v-if="headerIndex == 0"
			:style="bannerList.id != '' ? 'margin-top: calc(180px + 50rpx)' : 'margin-top: calc(100px + 50rpx)'">
			<!--  #endif -->
			<!--  #ifdef H5 -->
			<view class="page-list" v-if="headerIndex == 0"
				:style="bannerList.id != '' ? 'margin-top: calc(50rpx)' : 'margin-top: calc(50rpx)'">
				<!--  #endif -->
				<view v-if="orderList.length > 0">
					<view style="height: 100%; overflow: hidden;">
						<view class="positionre" v-for="(item, index) in orderList" :key="item.id">
							<view class="expNum">
								<view class='againOrder1'>{{item.create_time}}</view>
							</view>
							<view class='positionab'>
								<view class='listBox'>
									<view class='listBox-topcircle'></view>
									<view class='listBox-bottomcircle'></view>
									<view class="list-logistics" @click='checkExp(item)'>
										<view class="approve_img">
											<img v-if="item.approve_status == 1"
												src="../../static/images/examine_icon_1.png" mode="" />
											<img v-if="item.approve_status == 2"
												src="../../static/images/examine_icon_2.png" mode="" />
											<img v-if="item.approve_status == 3"
												src="../../static/images/examine_icon_3.png" mode="" />
											<img v-if="item.approve_status == 4"
												src="../../static/images/examine_icon_4.png" mode="" />
											<img v-if="item.approve_status == 5"
												src="../../static/images/examine_icon_5.png" mode="" />
										</view>
										<view class="expNum">
											<view>{{item.eps_name}}：<text
													selectable='true'>{{item.logistic_code == '' || item.logistic_code == null ? '无' : item.logistic_code}}</text>
												<span v-if="item.is_sub_order != 0" style="margin-left: 20rpx;">
													子母单({{JSON.parse((item.sub_orders != '' && item.sub_orders != null) ? item.sub_orders : '[]').length+1}})
												</span>
												<text style="padding-left: 20rpx;" v-if="item.pay_type_flag == 1">
													<text v-if="item.eps_pay_type == 1 ">现结</text>
													<text v-if="item.eps_pay_type == 2 ">到付</text>
													<text v-if="item.eps_pay_type == 3 ">月结</text>
												</text>
												<text style="padding-left: 20rpx;"
													v-if="item.pay_type_flag == 2">在线支付</text>
												<text style="padding-left: 20rpx;"
													v-if="item.pay_type_flag == 3">线下付</text>


												<!-- <view>{{subOrders}}</view> -->
											</view>
											<view class='logistic_code'
												v-if="item.logistic_code == ''||item.logistic_code == null">待打包裹</view>
										</view>
										<view class="expBox">
											<view class="expDetail" style='overflow: hidden;'>
												<text class='expDetail-receiver-icon'>&#xe6ec;</text>
												<view class="ePerson" style='margin-bottom: 20rpx;'>
													<text>{{item.receiver_name}}(收)</text>
													<view class="eLocale">
														{{item.receiver_province_name}}{{item.receiver_city_name}}{{item.receiver_exp_area_name}}{{item.receiver_address}}
													</view>
												</view>
												<view class='dashLine'>. . . . . . . . . . . . . . . . . . . . .</view>
											</view>
											<view class="expDetail" style='padding: 0;'>
												<text class='expDetail-sender-icon'>&#xe63e;</text>
												<view class="ePerson">
													<text>{{item.sender_name}}(寄)</text>
													<view class="eLocale">
														{{item.sender_province_name}}{{item.sender_city_name}}{{item.sender_exp_area_name}}{{item.sender_address}}
													</view>
												</view>
											</view>
											<view class="eRemark">
												备注：{{item.eps_remark == null ? '无' : item.eps_remark}}
											</view>
											<view v-if="item.err_msg != ''" class="emsg"><icon type="warn" size="14"/>错误信息：{{ item.err_msg == '' ? '无' : item.err_msg }}</view>
											
										</view>
										<view class="expNum1">
											<!-- 分享 -->
											<!-- #ifndef APP-PLUS || H5 || MP-QQ -->
											<view class="share-btn" v-if="item.logistic_code != null "
												@click.stop='share(item)'>
												<button :data-info="item" open-type="share"
													hover-start-time="1500">分享</button>
											</view>

											<!-- #endif -->

											<!-- 企业版 -->
											<view class="againOrder2" v-if="edition == 'ent'">
												<view class="againOrder3"
													v-if="item.logistic_code == ''||item.logistic_code == null"
													@click.stop='deleteOrder(item)'>
													删除订单
												</view>
												<view class="againOrder3" v-if="item.cancel == true"
													@click.stop='cancelOrder(item)'>
													取消订单
												</view>
												<view v-if="item.logistic_code != null" class="p-l"
													@click.stop="doGenerateimage(item)">预览面单</view>
											</view>
											<!-- 通用版 -->
											<view class="againOrder2" v-if="edition != 'ent'">
												<view class="againOrder3"
													v-if="item.logistic_code == ''||item.logistic_code == null"
													@click.stop='deleteOrder(item)'>
													删除订单
												</view>
												<view class="p-l" v-if="item.cancel == true"
													@click.stop='cancelOrder(item)'>
													取消订单
												</view>
												<view v-if="item.logistic_code != null" class="p-l"
													@click.stop="doGenerateimage(item)">预览面单</view>
											</view>
										</view>
									</view>
								</view>
							</view>
						</view>
						<view class='loading-box'>
							<view class="loading" v-if="searchLoading">正在加载...</view>
							<view class="loading complete" v-if="searchComplete">
								<bottom-producer color="#aaa" textBgColor="#dedede" :version="version">
								</bottom-producer>
							</view>
						</view>
					</view>
				</view>
				<view v-else>
					<view class="noOrderListData">{{noOrderListData}}</view>
				</view>
			</view>
			<!-- 我的包裹 -->
			<!-- 查询包裹 -->
			<view class="wrap" v-if="headerIndex == 1">
				<view class='codeWrap'>
					<input class='code' placeholder='请输入单号/收件人手机号' v-model="logistic_code"> </input>
					<text class='scan' @tap="scan">&#xe899;</text>
				</view>
				<view class='search' @tap="doSearch">查询</view>
				<!--腾讯广告-->
				<!--  #ifdef MP-WEIXIN -->
				<view class="banner_bottom">
					<ad unit-id="adunit-4d7327cacaafdb6a"></ad>
				</view>
				<!--  #endif -->
				<!--腾讯广告-->
			</view>
			<!-- 查询包裹页面 -->
			<!-- 多台打印机弹出框 -->
			<min-popup :show="show_pop_printer" @close="close_printer">
				<view class="title">打印机列表<text>（*请选择一下列表中任意一个打印机打印）</text></view>
				<view class="minPopup" v-for="(item, index) in printer_list" :key='index'>
					<view class="mi" @click="order_confirm_printe(item)">
						{{item.position_name}}({{item.printer_sn|printerFormat}}) --- <span
							v-if="item.printer_status === 1">{{item.printer_status_name}}</span><span
							v-else>{{item.printer_status_name}}</span>
					</view>
				</view>
			</min-popup>

			<!-- 快递公司列表 -->
			<tui-actionsheet :show="exprssShow" :item-list="exprsslistArr" @click="changeExpress"
				@cancel="cancelExpress">
			</tui-actionsheet>


			<!-- 预览面单 -->
			<template>
				<e-modal :visible.sync="showExpSheet" @cancel="showExpSheet =  false" width="65%">
					<img class="ExpSheet_img" :src="ExpSheet" />
				</e-modal>
			</template>


		</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	import bottomProducer from '../../compomets/bottom-producer/bottom-producer.vue';
	import minPopup from '../../components/min-popup.vue';
	import tuiActionsheet from "../../compomets/tui-actionsheet/tui-actionsheet.vue"
	export default {
		components: {
			bottomProducer,
			minPopup,
			tuiActionsheet
		},
		onLoad: function(options) {
			console.log('options--->', options);
			console.log('options.state--->', options.state);
			let root = this;
			if (options.state) {
				uni.setStorageSync('scene', options.state)
				uni.setStorageSync('openid', options.openid)
				uni.setStorageSync('sceneFirst', uni.getStorageSync('scene'))
				uni.setStorageSync('is_admin', options.is_admin)
				var myDate = new Date();
				var weekDate = new Date(myDate.getTime() - 7 * 24 * 3600 * 1000); // 计算开始时间用
				var weekDate2 = new Date(myDate.getTime() - 7 * 24 * 3600 * 1000); // 计算结束时间用
				var day = weekDate.getDay();
				var time = weekDate.getDate() - day + (day === 0 ? -6 : 1);
				var startDate = new Date(weekDate.setDate(time));
				root.searchInfo.create_starttime = startDate.getFullYear() + '-' + (startDate.getMonth() + 1) + '-' +
					startDate.getDate();
				var endDate = new Date(weekDate2.setDate(time + 6));
				root.searchInfo.create_endtime = endDate.getFullYear() + '-' + (endDate.getMonth() + 1) + '-' + endDate
					.getDate();
				this.getlocation_reminder()



			}
			if (options.search == 1) {
				root.headerIndex = 1
				root.index0 = 'header-top-left'
				root.index1 = 'header-top-right header-top-select'
				root.logistic_code = options.phoneNumber
				root.phoneNumber = options.phoneNumber
			} else {
				//进来第一次加载
				uni.showLoading({
					title: '加载中',
				})
				if (!getApp().globalData.searchflag) {
					setTimeout(function() {
						root.getOrderList();
					}, 500);
				}
			}
			//获取banner广告
			root.getBanners();
		},
		onShow: function() {
			let root = this;
			let searchInfo = uni.getStorageSync("searchInfo");
			console.log(searchInfo);
			if (searchInfo != "" && searchInfo != null) {
				root.searchInfo = searchInfo;
				switch (root.clickTab) {
					case '0':
						root.searchInfo.status = '0,1,2,3,4,5,7,9,-1,-4';
						break;
					case '1':
						root.searchInfo.status = '0';
						break;
					case '2':
						root.searchInfo.status = '1';
						break;
					case '3':
						root.searchInfo.status = '2,3,4';
						break;
					case '4':
						root.searchInfo.status = '5';
				}
				root.searchPageNo = 1;
				root.orderList = [];
				uni.removeStorageSync("searchInfo");
				setTimeout(function() {
					root.getOrderList('qucikSearch');
					root.searchInfo.create_starttime = this.$moment().add(-1, 'month').format('YYYY-MM-DD');
					root.searchInfo.create_endtime = this.$moment().format('YYYY-MM-DD');
				}, 500);


			}
			this.version = getApp().globalData.version;
			this.getUser()
		},
		//上拉加载
		onReachBottom: function() {
			let root = this;
			console.log(666, root.searchComplete);
			if (root.searchComplete == false) {
				root.isSearch = false;
				root.searchLoading = true;
				root.searchPageNo = root.searchPageNo + 1;
				root.getOrderList();
			} else if (root.searchComplete == true) {
				uni.showToast({
					title: '加载完成',
					duration: 2000
				});
			}
		},
		//下拉刷新
		onPullDownRefresh: function() {
			console.log('下拉刷新', this.clickTab);
			let root = this;
			// root.searchPageNo = 1;
			// root.searchComplete = false;
			// root.orderList = [];
			root.searchLoading = false;
			root.searchInfo = {
				approve_status: "", // 审批状态，全部不传，传状态则查对应状态：1-审批中；2-已同意；3-已驳回；4-已转审 5-未提交
				keyword: "",
				create_starttime: "",
				create_endtime: "",
				shipper_code: "",
				status: "",
				biz_code: 7001,
			}
			uni.showLoading({
				title: '刷新中',
				mask: true
			})
			// root.getOrderList();
			switch (root.clickTab) {
				case '0':
					root.getAllOrderList();
					break;
				case '1':
					root.getLsList();
					break;
				case '2':
					root.getQjList();
					break;
				case '3':
					root.getQsList();
					break;
				case '4':
					root.getCancelList();
			}
		},

		//用户点击右上角分享
		onShareAppMessage: function(res) {
			var shareItem = res.target.dataset.info;
			console.log('this.logisticsInfo---用户点击右上角分享', shareItem)
			var root = this;
			root.isShare = 1
			if (res.from === 'button') {
				// 来自页面内转发按钮
				console.log(res.target)
			}

			return {
				title: '运单号：' + (shareItem.logistic_code == 'null' ? '无' : shareItem.logistic_code),
				path: '/pages/checkExpress/logistics-info/logistics-info?logistic_code=' + shareItem.logistic_code +
					'&&status=' +
					shareItem.status +
					'&&eps_name=' + shareItem.eps_name +
					'&&sender_city_name= ' + shareItem.sender_city_name +
					'&&sender_name=' + shareItem.sender_name +
					'&&sender_mobile=' + shareItem.sender_mobile +
					'&&sender_province_name=' + shareItem.sender_province_name +
					'&&sender_exp_area_name=' + shareItem.sender_exp_area_name +
					'&&sender_address=' + shareItem.sender_address +
					'&&receiver_city_name= ' + shareItem.receiver_city_name +
					'&&receiver_name=' + shareItem.receiver_name +
					'&&receiver_mobile=' + shareItem.receiver_mobile +
					'&&receiver_province_name=' + shareItem.receiver_province_name +
					'&&receiver_exp_area_name=' + shareItem.receiver_exp_area_name +
					'&&receiver_address=' + shareItem.receiver_address +
					'&&eps_pay_type=' + shareItem.eps_pay_type +
					'&&eps_shipper_code=' + shareItem.eps_shipper_code +
					'&&sub_orders=' + shareItem.sub_orders,

				success: function(res) {
					// 转发成功
					root.isShare = 0;
				},
				fail: function(res) {
					// 转发失败
					root.isShare = 0;
				}
			}
			console.log('path', path)
		},
		data() {
			return {
				isShare: 0, //是否处于转发状态
				version: '',
				edition: uni.getStorageSync('edition'),
				edition_detail: uni.getStorageSync('edition_detail'),
				print_enable: uni.getStorageSync('print_enable'),

				headerIndex: 0, //0：我的包裹 1：查询包裹
				index0: 'header-top-left header-top-select',
				index1: 'header-top-right',
				orderList: [], //我的包裹列表数据
				totalOrder: 0, //包裹总数量
				noOrderListData: '',
				searchPageNo: 1, //设置加载的第几次 默认是第一次
				searchLoading: false,
				searchComplete: false, //全部加载
				isSearch: true, //查询开关
				logistic_code: '', //运单号
				phoneNumber: '', //授权获取微信的手机号
				searchInfo: {
					approve_status: "", // 审批状态，全部不传，传状态则查对应状态：1-审批中；2-已同意；3-已驳回；4-已转审
					keyword: "", //搜索关键词
					create_starttime: "", //下单时间--开始
					create_endtime: "", //下单时间--结束
					shipper_code: "", //包裹类型
					status: "0,1,2,3,4,5,7,9,-1,-4", //物流状态
					area_search: "", //地区
					biz_code: 7005,
				},
				bannerList: { //广告信息
					app_id: '', //跳转小程序ID
					banner: [], //广告图片地址
					id: '', //ID
					type: '', // 0：跳转小程序 1：跳转网页
					url: '' //跳转地址
				},
				clickTab: '0',
				printer_sn: '',
				// 如果检测到多台打印机，会返回printer_list（打印机列表），传入printer_sn字段，用传入的printer_sn打印
				printer_list: [],
				show_pop_printer: false,
				subOrders: 0,
				// printId:''
				exprsslistArr: [], //所有快递公司数组
				// exprsslistIndex:0,   //快递公司下表
				exprssShow: false, //快递公司弹窗
				exprsslist: [], //快递公司原始数组

				showExpSheet: false, //预览面单弹框
				ExpSheet: '', //预览面单IMG

			}
		},
		//定义过滤器
		filters: {
			printerFormat(array) {
				/// 将字符串转化成数组
				let arrBox = [...array];
				// 2.将数组中的4-7位变成*
				var str = '';
				//map() 方法返回一个新数组,数组中的元素为原始数组元素调用函数处理后的值
				arrBox.map((res, index) => {
					if (index > 3 && index < 8) {
						str += '*';
						// return '*';
					} else {
						str += res;
						// return res;
					}
				});
				return str;
			}
		},
		methods: {

			//获取微信定位接口
			getlocation_reminder(longitude, latitude) {
				Http.get('location_reminder', {
					openid: uni.getStorageSync('openid'),
					state: uni.getStorageSync('sceneFirst'),
					is_admin: uni.getStorageSync('is_admin'),
				}).then((res) => {
					if (res.data.success) {
						uni.setStorageSync('kdm_qyb_token', res.data.data.token);
					}



				})
			},

			//选择查询的物流公司
			changeExpress(e) {
				let exprsslistIndex = e.index;
				uni.navigateTo({
					url: './searchExpress-info/searchExpress-info?state=1&&eps_shipper_code=' +
						this.exprsslist[exprsslistIndex].en_abbre +
						"&&logistic_code=" + this.logistic_code +
						"&&logistic_name=" + this.exprsslist[exprsslistIndex].abbre_name
				})
			},
			//取消查询物流公司选择
			cancelExpress() {
				this.exprssShow = false;
			},
			//转发信息
			share(item) {
				console.log('item', item)
				var root = this;
				root.isShare = 1;
			},
			//获取用户信息后获取商家信息
			getUser() {
				let root = this;
				let openid = uni.getStorageSync('openid');
				console.log('----------openid-------2---', openid);
				if (openid == '' || openid == null) {
					console.log('----------openid-------3---', openid);
					//根据不同平台使用login登录方法
					uni.getProvider({
						service: 'oauth',
						success: function(res) {
							uni.login({
								provider: res.provider,
								success: function(res) {
									//#ifdef MP-WEIXIN
									Http.get('wxa_openid', {
										js_code: res.code,
										app_type: 'X_HELP'
									}).then((res) => {
										if (res.data.success) {
											uni.setStorageSync('openid', res.data.data
												.openid);
											uni.setStorageSync('session_key', res.data.data
												.session_key);

										} else {
											uni.showModal({
												title: '提示',
												content: res.data.message,
											})
										}
									});
									//#endif
									//#ifdef MP-ALIPAY
									Http.get('alipay_user_id', {
										code: res.code,
									}).then((res) => {
										if (res.data.success) {
											uni.setStorageSync('openid', res.data.data
												.user_id);

										} else {
											uni.showModal({
												title: '提示',
												content: res.data.message,
											})
										}
									});
									//#endif
								}
							});
						}
					});
				} else {

				}
			},

			//全部
			getAllOrderList() {
				this.clickTab = '0';
				this.searchInfo.status = '0,1,2,3,4,5,7,9,-1,-4';
				this.searchPageNo = 1;
				this.searchComplete = false;
				this.orderList = [];
				this.getOrderList();
			},
			//待打印
			getLsList() {
				this.clickTab = '1';
				this.searchInfo.status = '0';
				this.searchPageNo = 1;
				this.searchComplete = false;
				this.orderList = [];
				this.getOrderList();
			},
			//待揽件
			getQjList() {
				this.clickTab = '2';
				this.searchInfo.status = '1';
				this.searchPageNo = 1;
				this.searchComplete = false;
				this.orderList = [];
				this.getOrderList();
			},
			//已揽件
			getQsList() {
				this.clickTab = '3';
				this.searchInfo.status = '2,3,4';
				this.searchPageNo = 1;
				this.searchComplete = false;
				this.orderList = [];
				this.getOrderList();
			},
			//已签收
			getCancelList() {
				this.clickTab = '4';
				this.searchInfo.status = '5';
				this.searchPageNo = 1;
				this.searchComplete = false;
				this.orderList = [];
				this.getOrderList();
			},

			showPop_printer() {
				this.show_pop_printer = true;
			},
			close_printer() {

				this.show_pop_printer = false;
			},
			//跳转到首页
			goStoreInfo() {
				uni.redirectTo({
					url: '../storeInfo/storeInfo'
				});
			},
			//跳转到主界面
			goExpressIndex() {
				uni.redirectTo({
					url: '../express/express'
				});
			},
			//顶部菜单选择 0 我的包裹 1 查询包裹
			selectHeader(num) {
				let root = this;
				if (num == 0) {
					root.headerIndex = 0;
					root.index0 = 'header-top-left header-top-select';
					root.index1 = 'header-top-right';
					root.getOrderList();
				}
				if (num == 1) {
					root.headerIndex = 1;
					root.index0 = 'header-top-left';
					root.index1 = 'header-top-right header-top-select';
				}
			},
			//跳转到搜索
			goExpressSearch() {
				uni.navigateTo({
					url: "../express/express-search"
				})
			},
			//查询包裹订单数据
			getOrderList(str) {
				let root = this;
				let openid = uni.getStorageSync('openid');
				let searchInfo = root.searchInfo;
				// searchInfo.status = status;
				// searchInfo.wc_openid = openid;
				searchInfo.page = root.searchPageNo;
				console.log('searchInfo', JSON.stringify(searchInfo));
				Http.get('query_order', searchInfo).then((res) => {
					if (res.data.success) {
						let data = res.data.data;
						//如果第一次加载没有数据则显示没有数据
						if (root.searchPageNo == 1 && data.length == 0) {
							root.orderList = [];
							root.noOrderListData = '没有查询到您的包裹';
							root.searchComplete = true;
							root.searchLoading = false;
							root.totalOrder = 0;
							uni.hideLoading();
							return false;
						}
						//如果加载结果的length < page_size 则是最后一次加载
						if (data.length < res.data.page_size) {
							root.searchComplete = true; //加载完毕
						}
						if (root.searchPageNo == 1) {
							root.orderList = data;
						} else if (data.length > 0) {
							root.orderList = root.orderList.concat(data);
						}
						root.totalOrder = res.data.count;
						root.isSearch = true;
						root.searchLoading = false;
						uni.hideLoading();
						uni.stopPullDownRefresh();
					} else {
						uni.hideLoading();
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				});
			},
			//获取banner广告
			getBanners() {
				Http.get('ads', {
					position: '3'
				}).then((res) => {
					if (res.data.success) {
						this.bannerList = res.data.data;
					}
				})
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
			//跳转查看物流信息详情
			checkExp(item) {
				var logisticsInfo = item
				if (logisticsInfo.logistic_code != null) {
					uni.setStorageSync('logisticsInfo', logisticsInfo);
					//跳转查看详情
					uni.navigateTo({
						url: './logistics-info/logistics-info?logistic_code=' + logisticsInfo.logistic_code +
							'&&status=' +
							logisticsInfo.status +
							'&&eps_name=' + logisticsInfo.eps_name +
							'&&sender_city_name= ' + logisticsInfo.sender_city_name +
							'&&sender_name=' + logisticsInfo.sender_name +
							'&&sender_mobile=' + logisticsInfo.sender_mobile +
							'&&sender_mobile2=' + logisticsInfo.sender_tel +
							'&&sender_province_name=' + logisticsInfo.sender_province_name +
							'&&sender_exp_area_name=' + logisticsInfo.sender_exp_area_name +
							'&&sender_address=' + logisticsInfo.sender_address +
							'&&receiver_city_name= ' + logisticsInfo.receiver_city_name +
							'&&receiver_name=' + logisticsInfo.receiver_name +
							'&&receiver_mobile=' + logisticsInfo.receiver_mobile +
							'&&receiver_mobile2=' + logisticsInfo.receiver_tel +
							'&&receiver_province_name=' + logisticsInfo.receiver_province_name +
							'&&receiver_exp_area_name=' + logisticsInfo.receiver_exp_area_name +
							'&&receiver_address=' + logisticsInfo.receiver_address +
							'&&eps_pay_type=' + logisticsInfo.eps_pay_type +
							'&&eps_shipper_code=' + logisticsInfo.eps_shipper_code +
							'&&sub_orders=' + logisticsInfo.sub_orders
					})
				}
			},
			//跳转到扫码打印
			scan_print(item) {
				var data = item;
				uni.navigateTo({
					url: '../scanPrint/scanPrint?order_id=' + data.id,
				})
			},
			//打印
			goPrint(item) {
				uni.setStorageSync('item', item);
				uni.setStorageSync('printId', item.id);
				let printId = uni.getStorageSync('printId');
				uni.showLoading({
					title: '提交中',
					mask: true
				})
				Http.post('order2', {
					biz_code: '2005',
					id: printId,
					printer_sn: this.printer_sn
				}).then((res) => {
					uni.hideLoading();
					if (res.data.data.printer_list && res.data.data.printer_list.length > 1) { //多台打印机
						this.show_pop_printer = true;
						this.printer_list = res.data.data.printer_list;

					} else {

						uni.showModal({
							title: '提示',
							content: res.data.message,
							success: (res) => {
								this.getOrderList();
								uni.removeStorageSync('printId');
							}
						});
					}
				})
			},
			//重打
			goPrint1(item) {
				uni.setStorageSync('item', item);
				console.log('item', item);
				let printId = uni.getStorageSync('item').id;
				uni.showLoading({
					title: '提交中',
					mask: true
				})
				Http.post('order2', {
					biz_code: '3005',
					id: printId,
					printer_sn: this.printer_sn
				}).then((res) => {
					uni.hideLoading();
					if (res.data.data.printer_list && res.data.data.printer_list.length > 1) { //多台打印机
						this.show_pop_printer = true;
						this.printer_list = res.data.data.printer_list;
					} else {
						uni.showModal({
							title: '提示',
							content: res.data.message,
							success: (res) => {
								this.getOrderList();
								uni.removeStorageSync('item');
							}
						});
					}
				})
			},
			order_confirm_printe(e) {
				console.log('检测到多台打印机', e.printer_sn);
				let o = uni.getStorageSync('item');
				// let printId = uni.getStorageSync('item').id
				// let b = uni.getStorageSync('item').re_print
				this.printer_sn = e.printer_sn;
				uni.showLoading({
					title: '打印中...',
					mask: true
				})
				Http.post('order2', {
					biz_code: o.re_print == true ? '3005' : '2005',
					id: o.id,
					printer_sn: this.printer_sn
				}).then((res) => {
					uni.hideLoading();
					uni.showModal({
						title: '提示',
						content: res.data.message,
						success: (res) => {
							this.getOrderList();
							uni.removeStorageSync('item');
							this.printer_sn = '';
						}
					});
				})
				this.show_pop_printer = false;
			},
			//再来一单
			doAgainOrder(item) {
				console.log('item', item);
				var data = item;
				var scene = uni.getStorageSync('scene');
				var month_select = uni.getStorageSync('shopinfo').month_select //month_select   0  两个都显示   1 月结   2无月结'
				if (scene == '' || scene == '1') {
					uni.showModal({
						title: '提示',
						content: '请扫描二维码',
					})
				} else {
					uni.setStorageSync('againOrderInfo', data); //再来一单数据
					uni.setStorageSync('againOrder', 1); //是不是再来一单
					//#ifdef H5
					uni.setStorageSync('defaultSender', 0) //？？？
					//#endif

					if (data.pay_type_flag == 1) { //自由月结 去月结
						if (month_select == 2) { //自由月结 月结模式关闭 模式为无月结
							uni.showModal({
								title: '提示',
								content: '月结模式已禁用，是否进入无月结模式下单',
								success: (res) => {

									if (res.confirm) {
										uni.redirectTo({
											url: '../express/express_Nomonth/express_Nomonth'
										})
									} else if (res.cancel) {
										console.log('用户点击取消');
									}

								}
							});
						} else {
							uni.redirectTo({
								url: '../express/express'
							})
						}
					} else { //无月结 去无月结
						if (month_select == 1) { //自由月结 月结模式关闭 模式为无月结
							uni.showModal({
								title: '提示',
								content: '无月结模式已禁用，是否进入月结模式下单',
								success: (res) => {

									if (res.confirm) {
										uni.redirectTo({
											url: '../express/express'
										})
									} else if (res.cancel) {
										console.log('用户点击取消');
									}

								}
							});
						} else {
							uni.redirectTo({
								url: '../express/express_Nomonth/express_Nomonth'
							})
						}
					}




					// uni.redirectTo({
					// 	url: '../express/express'
					// })
				}
			},
			//预览面单
			doGenerateimage(item) {
				uni.showLoading({
					title: '请稍后...',
					mask: true
				})
				Http.post('generateimage', {
					code: item.logistic_code,
				}).then((res) => {
					uni.hideLoading();
					if (res.data.success) {
						this.showExpSheet = true
						this.ExpSheet = res.data.data[0]
					} else {
						uni.showModal({
							title: '提示',
							content: res.data.message,
						});
					}
				})
			},

			//删除订单
			deleteOrder(item) {
				console.log('id', item.id);
				let root = this;
				uni.showModal({
					title: '提示',
					content: '是否要删除该订单？',
					success: function(res) {
						if (res.confirm) {
							//支付宝小程序不支持delete，需改成post，接口de_order
							Http.post('de_order', {
								ids: item.id,
								type: item.logistic_code != '' ? 2 : 1,
							}).then(res => {
								if (res.data.success) {
									//从第一页重新加载数据
									root.orderList = [];
									root.searchPageNo = 1;
									root.getOrderList();
									uni.showToast({
										title: res.data.message,
										duration: 2000
									});
								}
							});
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})

			},
			//取消订单
			cancelOrder(item) {
				let root = this;
				let content = ''
				if (item.pay_type_flag == 2) {
					content = '	该运单冻结金额将在3个工作日内自动解冻'
				} else {
					content = '是否要取消该订单'
				}
				uni.showModal({
					title: '提示',
					content: content,
					success: function(res) {
						if (res.confirm) {
							Http.post('send_cancel_order', {
								id: item.id
							}).then((res) => {
								//从第一页重新加载数据
								root.orderList = [];
								root.searchPageNo = 1;
								root.getOrderList();
								uni.showToast({
									title: res.data.message,
									//#ifdef H5 || MP-WEIXIN || MP-BAIDU
									duration: 2000, //支付宝不支持duration
									//#endif
								});
							})
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})
			},
			//查询包裹--扫码
			scan: function() {
				let root = this;
				uni.scanCode({
					success: (res) => {
						root.logistic_code = res.result
					}
				})
			},
			//单号/收件人手机号--查询
			doSearch: function() {
				let root = this;
				if (root.logistic_code.length < 8) {
					uni.showModal({
						title: '提示',
						content: '包裹单号格式错误',
						showCancel: false,
					})
					return;
				}
				if (root.phoneNumber) {
					if (root.phoneNumber != root.logistic_code) {
						uni.showModal({
							title: '提示',
							content: '请输入运单号查询',
							showCancel: false,
						})
						return;
					}
				}
				uni.showLoading({
					title: '请求中...',
				})
				Http.get("logistics100", {
					"logistic_code": root.logistic_code
				}).then((res) => {
					uni.hideLoading()
					if (res.data.success) {
						let data = res.data.data;
						if (data.State == -1) {
							uni.showModal({
								title: '提示',
								content: res.data.message,
								showCancel: false,
							})
						} else if (data.State == 1) {
							let exprsslist = this.exprsslist = data.exprsslist;

							// let exprsslistIndex = 0;
							if (exprsslist.length > 1) {
								let exprsslistArr = [];
								for (let i = 0; i < exprsslist.length; i++) {
									exprsslistArr.push({
										text: exprsslist[i].abbre_name
									})
								}
								this.exprsslistArr = exprsslistArr;
								this.exprssShow = true;


								// uni.showActionSheet({
								// 	itemList: exprsslistArr,
								// 	success: function(res) {
								// 		exprsslistIndex = res.tapIndex;
								// 		uni.navigateTo({
								// 			url: './searchExpress-info/searchExpress-info?state=1&&eps_shipper_code=' +
								// 				exprsslist[exprsslistIndex].en_abbre +
								// 				"&&logistic_code=" + data.logistic_code +
								// 				"&&logistic_name=" + exprsslist[exprsslistIndex].abbre_name
								// 		})
								// 	},
								// 	fail: function(res) {

								// 	}
								// })
							} else {
								uni.navigateTo({
									url: './searchExpress-info/searchExpress-info?state=1&&eps_shipper_code=' +
										exprsslist[0].en_abbre +
										"&&logistic_code=" + data.logistic_code +
										"&&logistic_name=" + exprsslist[0].abbre_name
								})
							}

						} else if (res.data.data.State == 2) { //自己的包裹
							uni.navigateTo({
								url: './searchExpress-info/searchExpress-info?state=2&&eps_shipper_code=' +
									res.data.data.param.eps_shipper_code +
									"&&logistic_code=" + res.data.data.param.logistic_code +
									"&&logistic_name=" + res.data.data.param.abbre_name
							})
						} else if (data.State == 3) { //收件人手机号
							uni.navigateTo({
								url: './searchPhone-list/searchPhone-list?state=3&&list=' +
									JSON.stringify(data.LogisticList),
							})
						}
					} else {
						uni.showModal({
							title: '提示',
							content: res.data.message,
							showCancel: false,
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
		background-color: #eee;
		font-family: '微软雅黑';
	}

	.title {
		margin: 30rpx;
		padding-bottom: 25rpx;
		color: #333;
		border-bottom: 1px solid #e4e4e4;
	}

	.title text {
		font-size: 22rpx;
		color: #aaa;
	}

	/* #ifdef  MP-WEIXIN || MP-ALIPAY */
	.header {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 80px;
		font-size: 16px;
		z-index: 10;
	}

	/* #endif */

	.banner_view {
		height: 160rpx
	}

	.banner_img {
		height: 160rpx;
		width: 100%
	}

	.header-top {
		display: flex;
		justify-content: center;
		width: 100%;
		height: 28px;
		background: white;
		padding-top: 5px;
		padding-bottom: 5px;
	}

	.header-top-left {
		min-width: 96px;
		line-height: 28px;
		text-align: center;
		color: #2882d8;
		border-top: 1rpx solid #2882d8;
		border-left: 1rpx solid #2882d8;
		border-bottom: 1rpx solid #2882d8;
		border-top-left-radius: 4px;
		border-bottom-left-radius: 4px;
	}

	.header-top-right {
		min-width: 96px;
		line-height: 28px;
		text-align: center;
		color: #2882d8;
		border-top: 1rpx solid #2882d8;
		border-right: 1rpx solid #2882d8;
		border-bottom: 1rpx solid #2882d8;
		border-top-right-radius: 4px;
		border-bottom-right-radius: 4px;
	}

	.header-top-select {
		background: #2882d8;
		color: white;
		border-top: 1rpx solid #2882d8;
		border-left: 1rpx solid #2882d8;
		border-bottom: 1rpx solid #2882d8;
	}

	.header-bottom {
		width: 100%;
		text-align: center;
		background-color: #fff;
		line-height: 62rpx;
		font-size: 32rpx;
		color: #999999;
		box-sizing: border-box;
		margin-bottom: 1px;
		padding: 15rpx;
	}

	.header-bottom-box {
		display: flex;
	}

	.header-bottom-search {
		font-family: iconfont;
		position: absolute;
		left: 20rpx;
	}

	.header-bottom-searchorder {
		padding: 0;
		border: 1rpx solid #aaa;
		border-radius: 10rpx;
		width: 100%;
		height: 26px;
		line-height: 26px;
		text-align: center;
	}

	.page-list {
		position: relative;
		margin-top: 90px;
	}

	.positionre {
		position: relative;
		width: calc(100% - 52rpx);
		margin: 20rpx 26rpx;
		margin-top: 20rpx
	}

	.time {
		position: absolute;
		height: 30rpx;
		line-height: 30rpx;
		font-size: 28rpx;
		top: -34rpx;
		left: 12rpx;
		color: #999;
	}

	.positionab {
		position: relative;
		width: 100%;
		background-color: white;
		border-radius: 12rpx;
		overflow: hidden;
	}

	.listBox {
		display: flex;
		padding-top: 5px;
		flex-wrap: nowrap;
		position: relative;
		word-break: break-all;
	}

	.listBox-topcircle {
		position: absolute;
		right: -16rpx;
		bottom: calc(100rpx - 30rpx);
		width: 32rpx;
		height: 32rpx;
		border-radius: 15rpx;
		background-color: #dedede;
	}

	.listBox-bottomcircle {
		position: absolute;
		left: -16rpx;
		bottom: calc(100rpx - 30rpx);
		width: 32rpx;
		height: 32rpx;
		border-radius: 15rpx;
		background-color: #dedede;
	}

	.p-l {
		margin-left: 10px;
	}

	.againOrder {
		display: flex;
		padding: 0 20rpx;
		text-align: center;
		color: #2882d8;
		align-items: center;
		line-height: 24px;
		padding-top: 20rpx
	}

	.againOrder2 {
		display: flex;
		text-align: right;
		color: #2882d8;
		align-items: center;
		line-height: 24px;
		padding-top: 20rpx;
	}

	.share-btn {
		color: #2882d8;
		line-height: 24px;
		padding-top: 20rpx;
		position: absolute;
		left: 20rpx;
		z-index: 1;
	}

	.share-btn button {
		color: #2882d8;
		line-height: 24px;
		background: #fff;
		font-size: inherit;
		padding: 0 10rpx;
		border: none;
	}

	.share-btn button::after {
		border: none;
	}

	.againOrder3 {
		display: flex;
		padding: 0 20rpx;
		text-align: right;
		color: red;
		align-items: center;
		line-height: 24px;
		/* padding-top: 20rpx; */
		/* padding-left: 60rpx */
	}

	.againOrder1 {
		display: flex;
		text-align: center;
		align-items: center;
		line-height: 25rpx;
		padding-bottom: 20rpx;
		/* width: 73px; */

	}

	.list-logistics {
		width: calc(100% - 15rpx);
		background-color: white;
		padding: 20rpx;
	}

	.positionre:first-child .list-logistics {
		border-top: none;
	}

	.expNum {
		font-size: 28rpx;
		color: #a7aaac;
		line-height: 28rpx;
		display: flex;
		justify-content: space-between;
	}

	.expNum1 {
		font-size: 30rpx;
		color: #a7aaac;
		line-height: 28rpx;
		display: flex;
		justify-content: flex-end;
	}

	.logistic_code {
		color: #e00;
	}

	.exp_type {
		padding-right: 50rpx;
	}

	.expBox {
		display: flex;
		flex-wrap: wrap;
		border-bottom: 1rpx dashed #a7aaac;
		font-size: 30rpx;
		padding-bottom: 20rpx;
	}

	.expDetail {
		width: 100%;
		text-align: center;
		display: flex;
		padding-top: 28rpx;
		position: relative;
	}

	.expDetail-receiver-icon {
		font-family: iconfont;
		color: #2882d8;
		margin-right: 20rpx;
		line-height: 36rpx;
		font-weight: 700;
		font-size: 26rpx;
		width: 26rpx;
		text-align: center;
	}

	.expDetail-sender-icon {
		font-family: iconfont;
		color: #2882d8;
		margin-right: 20rpx;
		line-height: 36rpx;
		font-weight: 700;
		font-size: 26rpx;
		width: 26rpx;
		text-align: center;
		position: relative;
	}

	.expIcon {
		width: 24%;
		display: flex;
		align-items: center;
	}

	.youjiantou {
		height: 20rpx;
		text-align: center;
		position: absolute;
		top: 50%;
		margin-top: -10rpx;
	}

	.eLocale {
		color: #a7aaac;
		font-size: 28rpx;
		line-height: 40rpx;
		margin-top: 8rpx;
	}

	.ePerson {
		color: black;
		margin-right: 20rpx;
		text-align: left;
		font-size: 34rpx;
	}

	.dashLine {
		position: absolute;
		top: 48rpx;
		left: 13rpx;
		text-align: center;
		font-weight: 700;
		line-height: 16rpx;
		color: #2882d8;
		width: 6px;
		transform: translate(-50%);
		font-size: 40rpx;
	}

	.arrow-up {
		position: absolute;
		top: 58rpx;
		left: 13rpx;
		text-align: center;
		font-weight: 700;
		color: #43709c;
		transform: translate(-50%);
		font-size: 22rpx;
	}

	.exMore {
		width: 10%;
		background: #d2d2d2;
	}

	.icon-songdazhi2x {
		font-size: 20rpx;
		color: #acacac !important;
	}

	.noOrderListData {
		padding: 35rpx;
		font-size: 38rpx;
	}

	.directionline {
		border-bottom: 4rpx solid #acacac;
		height: 0;
		width: 100%;
		position: relative;
		text-align: center;
	}

	.ex_status {
		width: 108rpx;
		height: 50rpx;
		line-height: 50rpx;
		background-color: #fff;
		font-size: 32rpx;
		position: absolute;
		top: 50%;
		left: 50%;
		color: #5a5a5a;
		margin-top: -25rpx;
		margin-left: -54rpx;
	}

	.jiantou {
		position: absolute;
		width: 18rpx;
		height: 0;
		border-bottom: 4rpx solid #acacac;
		right: -2rpx;
		top: -2rpx;
		-webkit-transform: rotate(45deg);
		transform: rotate(45deg);
		-webkit-transform-origin: 100% 0 0;
		transform-origin: 100% 0 0;
	}

	.loading {
		text-align: center;
		box-sizing: border-box;
		padding: 0 20rpx;
		font-size: 30rpx;
	}

	.loading:before {
		display: inline-block;
		margin-right: 5rpx;
		vertical-align: middle;
		content: '';
		width: 40rpx;
		height: 40rpx;
		background: url(data:image/gif;base64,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) no-repeat;
		background-size: contain;
		animation: rotate 1s linear infinite;
	}

	.loading.complete:before {
		display: none;
	}

	.loading-box {
		height: 80rpx;
		margin-bottom: 140rpx;
	}

	.complete {
		position: relative;
		padding: 40rpx 20rpx;
		padding-bottom: 80px;
	}

	.wrap {
		width: auto;
		margin: 0 16rpx;
		margin-top: 270rpx;
		padding: 56px 50rpx 50px 50rpx;
		font-size: 16px;
		background: rgba(247, 247, 247, 1);
		border-radius: 4px;
		border: 1px solid rgba(204, 204, 204, 1);
	}

	.codeWrap {
		width: 100%;
		height: 40px;
		line-height: 40px;
		display: flex;
		border-radius: 6px;
		border: 1px solid #ccc;
		margin-bottom: 18px;
		background: white;
	}

	.code {
		flex-shrink: 1;
		width: calc(100% - 8px);
		height: 40px;
		line-height: 40px;
		padding: 0 4px;
	}

	.scan {
		font-family: iconfont;
		flex-shrink: 0;
		width: 50px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		font-size: 25px;
	}

	.search {
		width: 100%;
		height: 40px;
		line-height: 40px;
		text-align: center;
		color: white;
		background: #2882d8;
		border-radius: 6px;
		left: 0;
		position: static;
	}

	.banner_bottom {
		position: absolute;
		bottom: 130rpx;
		left: 0;
		width: 100%;
	}

	.bottom {
		position: fixed;
		bottom: 0;
		left: 0;
		display: flex;
		height: 110rpx;
		width: 100%;
		background: white;
		line-height: 120rpx;
		color: rgb(140, 140, 140);
		z-index: 1;
		border-top: 0.02mm solid #e8e8e8;
	}

	.bottom-view {
		display: flex;
		width: 100%;
		text-align: center;
		flex-direction: column;
		padding: 14rpx 0;
		height: 82rpx;
		line-height: 92rpx;
		justify-content: center;
	}

	.bottom-view-image {
		text-align: center;
		height: 64rpx;
	}

	.bottom-view-image image {
		width: 56rpx;
		height: 56rpx;
	}

	.bottom-view-text {
		height: 30rpx;
		line-height: 30rpx;
		font-size: 26rpx;
	}

	.top-menu {
		display: flex;
		justify-content: space-around;
		/* margin-top: 3.5rem; */
		background: white;
		padding-top: 16rpx;


	}

	.none-message {
		font-size: 5rpx;
		position: absolute;
		text-align: center;
		display: flex;
		flex-direction: column;
		width: 100%;
		top: 200rpx;

	}

	.none-message image {
		width: 400rpx;
		height: 260rpx;
		margin: 0 auto;
		padding-top: 50rpx;
		padding-bottom: 20rpx;
	}

	.unClick-tab {
		color: #606266;
		margin-bottom: 16rpx;

	}

	.click-tab {
		color: #2882d8;
		border-bottom: 2px solid #2882d8;
		margin-bottom: 16rpx;

	}

	.minPopup {
		display: flex;
		align-items: center;
		padding: 25rpx 30rpx;
		border-bottom: 1px solid #e4e4e4;
		white-space: nowrap;
		overflow: auto;
	}

	.mi {
		padding-left: 0.625rem;
	}

	.eRemark {
		color: #a7aaac;
		font-size: 28rpx;
		line-height: 40rpx;
		margin-top: 8rpx;
		margin-left: 46rpx;
	}

.emsg {
	margin-top: 30rpx;
	margin-left: 44rpx;
	font-size: 24rpx;
	color: #5e6b80;
	padding-right: 16rpx;
	margin-bottom: 20rpx;
}
.emsg icon{
	margin-right: 8rpx;
	vertical-align: text-top;
}
	.ExpSheet_img {
		width: 100%;
		height: auto;
	}

	.search_tip {
		display: flex;
		justify-content: center;
		background: white;
		padding: 10rpx 0;
		font-size: 30rpx;
	}

	.approve_img img {
		position: absolute;
		right: 40rpx;
		top: 40rpx;
		z-index: 99;
		width: 160rpx;
		height: 144rpx;
	}
</style>

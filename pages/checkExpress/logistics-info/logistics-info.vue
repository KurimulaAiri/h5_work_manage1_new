/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/26
* @Description:物流信息
*/
<template>
	<view>
		<view class="page-info">
			<view class="page-title">
				<view class="top-center" @tap='pasteOrderNo'>运单号: <text selectable='true'>{{orderNo == 'null' || orderNo == '' ? '无' : orderNo}}</text>
				<!-- #ifndef H5 -->
				<text style='font-size:20rpx !important;color:#808080;'>(点击复制)</text>
				<!-- #endif -->	 
				</view>
				<!-- #ifndef APP-PLUS || H5 || MP-QQ -->
				<button open-type="share" class="share" hover-start-time="1500">
					<text class='icon'>&#xe6f2;</text>
					<view class='shareEmpty' @tap='share'></view>
				</button>
				<!-- #endif -->
			</view>
			<view class="expInfo">
				<view class='eps_name'>包裹类型：{{logisticsInfo.eps_name}}({{eps_pay_type_cname}})</view>
			</view>
			<view class='detail-bottom'>
				<!-- 寄件人 -->
				<view class='det-box'>
					<view class='det-ico'>
						<view class='det-ico-txt sender-ico'><text class='icon'>&#xe651;</text></view>
					</view>
					<view class='det-info'>
						<view class='det-info-top'>
							<view class='det-name'>{{logisticsInfo.sender_name}}</view>
							<view class='det-tel' v-if="isShare == 0">
								{{logisticsInfo.sender_mobile}}
								<text v-if="logisticsInfo.sender_mobile2">({{logisticsInfo.sender_mobile2}})</text>
							</view>
							<view v-else class='det-tel'>{{sender_mobile}}</view>
						</view>
						<view class='det-address'>{{logisticsInfo.sender_province_name}} {{logisticsInfo.sender_city_name}}
							{{logisticsInfo.sender_exp_area_name}} {{logisticsInfo.sender_address}}
						</view>
					</view>
				</view>
				<!-- 收件人 -->
				<view class='det-box'>
					<view class='det-ico' style="padding-right: 0rpx; padding-left: 16rpx; transform: rotate(180deg); transform-origin: 50% 50%;">
						<view class='det-ico-txt receiv-ico'><text class='icon'>&#xe651;</text></view>
					</view>
					<view class='det-info'>
						<view class='det-info-top'>
							<view class='det-name'>{{logisticsInfo.receiver_name}}</view>
							<view class='det-tel' v-if="isShare == 0">
								{{logisticsInfo.receiver_mobile}}
								<text v-if="logisticsInfo.receiver_mobile2">({{logisticsInfo.receiver_mobile2}})</text>
							</view>
							<view v-else class='det-tel'>{{receiver_mobile}}</view>
						</view>
						<view class='det-address'>{{logisticsInfo.receiver_province_name}} {{logisticsInfo.receiver_city_name}}
							{{logisticsInfo.receiver_exp_area_name}} {{logisticsInfo.receiver_address}}
						</view>
					</view>
				</view>
				
				<!-- 有子母单 显示子母单信息 -->
				<view v-if="sub_orders.length > 0">
					<view class="r_t">
					  <view class="r_c_title">序号</view>
					  <view class="r_c_status">运单号</view>
					  <view class="r_c_m">操作</view>
					</view>
					<view style="display: flex; padding: 13rpx;">
						<view class="r_c_num">1/{{sub_orders.length+1}}</view>
						<view class="r_c_status">{{orderNo}}母单</view>
						<view class="r_c_m" @click="showLogistics(orderNo)">物流</view>
					</view>
					<view style="display: flex; padding: 13rpx;" v-for="(item, index) in sub_orders" :key='index'>
					  <view class="r_c_num">{{(index+2) + '/' + (sub_orders.length+1)}}</view>
					  <view class="r_c_status">{{item}}子单</view>
					  <view class="r_c_m" @click="showLogistics(item)">物流</view>
					</view>
				</view>
				
			</view>
			
			<!-- 无子母单直接显示物流信息 -->
			<template v-if="sub_orders.length <= 0">
				<!-- 物流进展 -->
				<view class="expDetail">
					<view v-if="detailData">
						<view class="detail-list" v-for="item in detailData" :key='item'>
							<view class="list-time">
								<view class="hour">{{item.hour}}</view>
								<view class="day">{{item.day}}</view>
							</view>
							<view class="list-dot" :class="index == 0 ? 'list-dot-first' : ''"></view>
							<view class="list-text"><text selectable='true'>{{item.AcceptStation}}</text></view>
						</view>
					</view>
					<view wx:else>
						<view class="noData"><text class='noData-icon'>&#xe684;</text>{{noData}}</view>
					</view>
					<view class="noData" v-if="noData == ''">
						<text class='noData-icon'>&#xe610;</text>若有疑问可到网上查询哦！
					</view>
				</view>
			</template>
			
		</view>
		<view class='gohomeWrap' @tap='goStoreInfo'>
			<image src='../../../static/images/home.png'></image>
		</view>
		<!-- 底线 -->
		<view class='bottom-illustration'>
			<bottom-producer textBgColor="#f7f7f7" color="#bbb" :version="version"></bottom-producer>
		</view>
	</view>
</template>

<script>
	import Http from '../../../static/utils/http.js'
	import bottomProducer from '../../../compomets/bottom-producer/bottom-producer.vue';
	export default {
		components: {
			bottomProducer
		},
		onShow: function(){
			this.version = getApp().globalData.version
		},
		onLoad: function(options) {
			//显示Loding
			uni.showLoading({
				title: '数据加载中',
			})
			var logisticsInfo = options;
			this.logisticsInfo = logisticsInfo
			console.log('this.logisticsInfo',this.logisticsInfo)
			if(logisticsInfo.sub_orders != ''){
				var sub = logisticsInfo.sub_orders
				this.sub_orders = JSON.parse(sub)
			}
			var root = this;
			var status = logisticsInfo.status;
			root.orderNo = logisticsInfo.logistic_code
			root.status = status
			//设置隐藏号码
			var sender_mobile = logisticsInfo.sender_mobile;
			sender_mobile = sender_mobile.slice(0, 4) + '***' + sender_mobile.slice(sender_mobile.length - 4, sender_mobile.length);
			var receiver_mobile = logisticsInfo.receiver_mobile;
			receiver_mobile = receiver_mobile.slice(0, 4) + '***' + receiver_mobile.slice(receiver_mobile.length - 4,
				receiver_mobile.length);
			root.sender_mobile = sender_mobile
			root.receiver_mobile = receiver_mobile
			root.getPaytypename(logisticsInfo.eps_shipper_code, logisticsInfo.eps_pay_type);
			//判断是否是从邮票模式进来，且状态为还没寄出
			if (logisticsInfo.logistic_status == 0 || logisticsInfo.logistic_status == 1 || logisticsInfo.logistic_status == 3) {
				root.orderNo = '无'
				root.noData = '该单号暂无物流进展，若有疑问可到网上查询哦！'
				uni.hideLoading();
			} else {
				Http.get('logistics', {
					logistic_code: logisticsInfo.logistic_code
				}).then((res) => {
					var orderList = res.data.data.Traces;
					var nowstatus = res.data.data.State;
					console.log(orderList);
					if (res.statusCode == 200) {
						if (orderList.length > 0) {
							//添加hour 跟 day
							for (var index in orderList) {
								var timestr = orderList[index].AcceptTime;
								var spaceindex = timestr.lastIndexOf(' ')
								var hour = timestr.substring(spaceindex + 1);
								var mhindex = hour.lastIndexOf(':');
								orderList[index].hour = hour.substring(0, mhindex)
								orderList[index].day = timestr.substring(0, spaceindex)
							}
							//更新数据
							root.detailData = orderList
							//如果有数据强制更改状态为 在途中.....
							if (nowstatus < 5 && nowstatus > 1) {
								root.status = 3
							} else {
								root.status = nowstatus
							}
						} else {
							root.noData = '该单号暂无物流进展，若有疑问可到网上查询哦！'
						}
					} else {
						root.noData = '该单号暂无物流进展，若有疑问可到网上查询哦！'
					}
					uni.hideLoading();
				}).catch((res) => {
					uni.showLoading({
						title: '查询出错，请稍后再试',
					})
					root.noData = '该单号暂无物流进展，若有疑问可到网上查询哦！'
					uni.hideLoading();
				});
			}
		},
		//用户点击右上角分享
		onShareAppMessage: function(res) {
			var logisticsInfo = this.logisticsInfo;
			console.log('this.logisticsInfo---用户点击右上角分享',this.logisticsInfo)
			var root = this;
			root.isShare = 1
			if (res.from === 'button') {
				// 来自页面内转发按钮
				console.log(res.target)
			}
			console.log(this.imageUrl);
			return {
				title: '运单号：' + (logisticsInfo.logistic_code == 'null' ? '无' : logisticsInfo.logistic_code),
				path: '/pages/checkExpress/logistics-info/logistics-info?logistic_code=' + logisticsInfo.logistic_code + '&&status=' + root.status +
					'&&eps_name=' + logisticsInfo.eps_name +
					'&&sender_city_name= ' + logisticsInfo.sender_city_name +
					'&&sender_name=' + logisticsInfo.sender_name +
					'&&sender_mobile=' + root.sender_mobile +
					'&&sender_province_name=' + logisticsInfo.sender_province_name +
					'&&sender_exp_area_name=' + logisticsInfo.sender_exp_area_name +
					'&&sender_address=' + logisticsInfo.sender_address +
					'&&receiver_city_name= ' + logisticsInfo.receiver_city_name +
					'&&receiver_name=' + logisticsInfo.receiver_name +
					'&&receiver_mobile=' + root.receiver_mobile +
					'&&receiver_province_name=' + logisticsInfo.receiver_province_name +
					'&&receiver_exp_area_name=' + logisticsInfo.receiver_exp_area_name +
					'&&receiver_address=' + logisticsInfo.receiver_address +
					'&&eps_pay_type=' + this.logisticsInfo.eps_pay_type +
					'&&eps_shipper_code=' + this.logisticsInfo.eps_shipper_code +
					'&&sub_orders=' + this.logisticsInfo.sub_orders,
					
				success: function(res) {
					// 转发成功
					root.isShare = 0;
				},
				fail: function(res) {
					// 转发失败
					root.isShare = 0;
				}
			}
			 console.log('path',path)
		},
		data() {
			return {
				orderNo: '',
				detailData: null,
				noData: '',
				status: '',
				logisticsInfo: [],
				sender_mobile: '', //转发时需要把号码隐藏
				receiver_mobile: '', //转发时需要把号码隐藏
				isShare: 0, //是否处于转发状态
				eps_pay_type_cname: '',
				version: '',
				sub_orders: []
			}
		},
		methods: {
			//子母单 查看物流
			showLogistics: function(code) {
				console.log('跳转页面', code);
				console.log('this.logisticsInfo---子母单',this.logisticsInfo)
				//跳转查看详情
				uni.navigateTo({
					url: './logistics-info-sub/logistics-info-sub?logistic_code=' + code + '&&status=' +
						this.logisticsInfo.status +
						'&&eps_name=' + this.logisticsInfo.eps_name +
						'&&sender_city_name= ' + this.logisticsInfo.sender_city_name +
						'&&sender_name=' + this.logisticsInfo.sender_name +
						'&&sender_mobile=' + this.logisticsInfo.sender_mobile +
						'&&sender_mobile2=' + this.logisticsInfo.sender_tel +
						'&&sender_province_name=' + this.logisticsInfo.sender_province_name +
						'&&sender_exp_area_name=' + this.logisticsInfo.sender_exp_area_name +
						'&&sender_address=' + this.logisticsInfo.sender_address +
						'&&receiver_city_name= ' + this.logisticsInfo.receiver_city_name +
						'&&receiver_name=' + this.logisticsInfo.receiver_name +
						'&&receiver_mobile=' + this.logisticsInfo.receiver_mobile +
						'&&receiver_mobile2=' + this.logisticsInfo.receiver_tel +
						'&&receiver_province_name=' + this.logisticsInfo.receiver_province_name +
						'&&receiver_exp_area_name=' + this.logisticsInfo.receiver_exp_area_name +
						'&&receiver_address=' + this.logisticsInfo.receiver_address +
						'&&eps_pay_type=' + this.logisticsInfo.eps_pay_type +
						'&&eps_shipper_code=' + this.logisticsInfo.eps_shipper_code+
						'&&sub_orders=' + this.logisticsInfo.sub_orders,
				})
				
			},
			//复制订单号
			pasteOrderNo: function() {
				var root = this;
				var orderNo = root.orderNo;
				uni.setClipboardData({
					data: orderNo,
					success: function(res) {
						uni.showToast({
							title: '已复制订单号',
							icon: 'success',
						})
					}
				})
			},
			//转发信息 
			share: function() {
				var root = this;
				root.isShare = 1;
			},
			//跳转到首页
			goStoreInfo() {
				uni.showModal({
					title: '提示',
					content: '是否想要跳到首页',
					success: function(res) {
						if (res.confirm) {
							uni.redirectTo({
								url: '../../storeInfo/storeInfo'
							})
						} else if (res.cancel) {
							console.log('用户点击取消');
						}
					}
				})
			},
			getPaytypename(eps_shipper_code, eps_pay_type) {
				var root = this;
				Http.get('pay_type', {
					'shipperCode': eps_shipper_code
				}).then((res) => {
					if (res.data.success) {
						let data = res.data.data;
						for (let i = 0; i < data.length; i++) {
							if (data[i].paytype == eps_pay_type) {
								root.eps_pay_type_cname = data[i].paytypename;
							}
						}
					}
				})
			},
		}
	}
</script>

<style>
	page {
		font-family: '微软雅黑';
		background-color: #f7f7f7;
	}

	.icon {
		font-family: iconfont;
		font-size: 18px;
	}

	.page-info {
		width: 80%;
		margin: auto;
		border-radius: 14rpx;
		margin-top: 40rpx;
		padding: 20rpx 40rpx 20rpx 40rpx;
		background-color: white;
		font-size: 28rpx;
		box-shadow: 1rpx 2rpx 4rpx 2rpx #e0e0e0;

	}

	.page-title {
		background-color: white;
		color: black;
		line-height: 60rpx;
		display: flex;
		justify-content: space-between;
		font-size: 32rpx;
		font-weight: 600;
		border-bottom: 0 solid;
	}

	.top-center {
		color: #2882d8;
	}

	.share {
		background-color: rgba(1, 1, 1, 0);
		border: 0px solid white;
		border-radius: 0rpx;
		color: #2882d8;
		margin: 0;
		line-height: 60rpx;
		padding: 0;
		font-size: 34rpx;
		position: relative;
	}

	.page-title button:after {
		border: 0px solid white;
	}

	.eps_name {
		line-height: 60rpx;
		margin-right: 60rpx;
		color: #808080;
	}

	.expInfo {
		display: flex;
		justify-content: space-between;
		position: relative;
		background-color: white;
		border-bottom: 1px dashed #D2D2D2;
		padding-bottom: 14rpx;
		margin-bottom: 14rpx;
	}

	.expCompony {
		color: #366290;
		font-size: 34rpx;
	}

	.status {
		display: flex;
		height: 60rpx;
		font-size: 28rpx;
	}

	.status-icon {
		margin: 12rpx 8rpx 12rpx 0;
		width: 36rpx;
		height: 36rpx;
		line-height: 36rpx;
		text-align: center;
		border-radius: 50%;
		background-color: #808080;
	}

	.status-txt {
		font-size: 28rpx;
		color: #808080;
		line-height: 60rpx;
	}

	.statusfont {
		font-size: 26rpx;
		color: #fff;
	}

	/* 中间信息部分 */
	.detail-bottom {
		background: #fff;
		border-bottom: #ddd 1rpx dashed;
	}

	.detail-box {
		position: fixed;
		top: 50%;
		left: 50%;
		margin-top: -300rpx;
		margin-left: -350rpx;
		width: 700rpx;
		background: #fff;
		border-radius: 10rpx;
	}

	.detail-top {
		display: flex;
		justify-content: space-between;
		border-bottom: 2rpx solid #d2d2d2;
		line-height: 80rpx;
		padding: 10rpx 30rpx;
	}

	.detail-top text {
		color: #676767;
	}

	.detail-content {
		display: flex;
		justify-content: space-between;
		border-bottom: 2rpx solid #d2d2d2;
		flex-wrap: nowrap;
	}

	.det-city {
		width: 40%;
		height: 160rpx;
		font-size: 50rpx;
		line-height: 160rpx;
		color: #000;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.city-left {
		text-align: right;
	}

	.det-goto {
		display: flex;
		align-items: center;
	}

	.goto-icon {
		width: 100rpx;
		border: 2rpx solid #000;
		position: relative;
	}

	.goto-icon::after {
		position: absolute;
		content: '';
		width: 20rpx;
		border: 2rpx solid #000;
		right: -2rpx;
		top: -2rpx;
		color: #333;
		-webkit-transform: rotate(45deg);
		transform: rotate(45deg);
		-webkit-transform-origin: 100% 0 0;
		transform-origin: 100% 0 0;
	}

	.detail-bottom {
		padding: 0 0 20rpx 0;
	}

	.det-box {
		display: flex;
		padding: 20rpx 0 10rpx;
	}

	.det-ico {
		width: 70rpx;
		display: flex;
		flex-shrink: 0;
		align-items: center;
		justify-content: center;
		padding-right: 16rpx;
	}

	.det-ico-txt {
		width: 60rpx;
		height: 60rpx;
		text-align: center;
		line-height: 60rpx;
		border-radius: 50%;
		color: #fff;
	}

	.sender-ico {
		background-color: #4fae50;
	}

	.receiv-ico {
		background-color: #ff2c55;
	}

	.det-info {
		font-size: 34rpx;
	}

	.det-info-top {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
	}

	.det-name {
		margin-bottom: 4rpx;
		margin-right: 50rpx;
		white-space: nowrap;
	}

	.det-address {
		padding-right: 10rpx;
		color: #808080;
		font-size: 28rpx;
	}

	/* 中间信息部分结束 */
	.expDetail {
		padding: 50rpx 0;
		background-color: #fff;
	}

	.detail-list {
		display: flex;
		flex-wrap: nowrap;
		align-items: center;
	}

	.list-time {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		flex-shrink: 0;
		width: 208rpx;
		box-sizing: border-box;
		padding-right: 20rpx;
		font-size: 31rpx;
		color: #a7aaac;
	}

	.list-dot {
		flex-shrink: 0;
		width: 24rpx;
		height: 24rpx;
		border-radius: 50%;
		background-color: #b9bbbd;
		z-index: 10;
	}

	.list-text {
		padding: 32rpx 38rpx;
		padding-right: 30rpx;
		font-size: 32rpx;
		color: #5a5a5a;
		margin-left: -12rpx;
		border-left: 2rpx solid #b9bbbd;
		position: relative;
	}

	.detail-list:first-child .list-text::before {
		content: '';
		position: absolute;
		width: 32rpx;
		height: 50%;
		bottom: 50%;
		left: -3rpx;
		background-color: #fff;
	}

	.detail-list:last-child .list-text::after {
		content: '';
		position: absolute;
		width: 32rpx;
		height: 50%;
		top: 50%;
		left: -3rpx;
		background-color: #fff;
	}

	.noData {
		padding: 35rpx;
		text-align: center;
		color: #808080;
	}

	.noData-icon {
		font-family: iconfont;
		margin-right: 10rpx;
		color: #808080;
	}

	.list-dot-first {
		background-color: #f76161;
	}

	.bottom {
		height: 80rpx;
		padding: 40rpx 20rpx;
		position: relative;
		padding-top: 80rpx;
	}

	.bottomview {
		width: 100%;
		height: 100%;
		position: relative;
	}

	.bottomline {
		border-top: 1rpx solid #d47c2f;
	}

	.bottomtext {
		position: absolute;
		width: 380rpx;
		height: 36rpx;
		right: 50%;
		margin-right: -175rpx;
		margin-top: -18rpx;
		color: #d47c2f;
		background-color: #f7f7f7;
		text-align: center;
		font-size: 26rpx;
	}

	.shareEmpty {
		width: 100%;
		height: 100%;
		position: absolute;
		top: 0;
		z-index: 10;
	}

	.bottom-illustration {
		margin-top: 80px;
	}

	.gohomeWrap {
		display: flex;
		align-items: center;
		justify-content: center;
		position: fixed;
		z-index: 10;
		width: 47px;
		height: 47px;
		line-height: 47px;
		border-radius: 25px;
		left: 25px;
		bottom: 50px;
		background: #2882d8;
		text-align: center;
		box-shadow: 1rpx 1rpx 2px 1px #bbb;
	}

	.gohomeWrap image {
		position: relative;
		top: -2px;
		width: 24px;
		height: 24px;
	}

	.gohome {
		font-size: 38rpx;
		color: white;
	}
	.r_t {
	  display: flex;
	  align-items: center;
	  background-color: #2882d8;
	  border-top-left-radius: 10rpx;
	  border-top-right-radius: 10rpx;
	  padding: 10rpx;
	  color: white !important;
	  font-size: 30rpx;
	  margin-top: 20rpx;

	}
	.r_t .r_c_m {
	  color: white !important;
	}
	.r_c {
	  display: flex;
	  align-items: center;
	  padding: 10rpx;
	  font-size: 30rpx;
	  border-bottom: 1px solid #f3f2f2;
	}
	.r_c_title {
	  width: 20%;
	}
	.r_c_status {
	  width: 60%;
	}
	.r_c_m {
	  width: 20%;
	  color: #2882d8;
	}
	.r_c_num {
	  width: 20%;
	  color: #999;
	}
</style>

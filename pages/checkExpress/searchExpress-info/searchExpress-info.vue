/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/26
* @Description:订单详情
*/
<template>
	<view>
		<view class="page-info">
			<view class="page-title">
				<view class="top-center" @tap='pasteOrderNo'>运单号: <text selectable='true'>{{param.logistic_code}}</text><text
					 style='font-size:20rpx !important;color:#808080;'>(点击复制)</text></view>
				<!-- #ifndef APP-PLUS || H5 || MP-QQ -->	 
				<button open-type="share" class="share" hover-start-time="1500">
					<text class='icon'>&#xe6f2;</text>
					<view class='shareEmpty' @tap='share'></view>
				</button>
				<!-- #endif -->
			</view>
			<view class="expInfo">
				<view class='eps_name'>包裹类型：{{param.logistic_name}}{{param.state!=2?"":"("}}{{logisticsInfo.eps_pay_type_cname}}{{param.state!=2?"":")"}}</view>
			</view>
			<view class='detail-bottom' v-if="param.state!=1">
				<view class='det-box'>
					<view class='det-ico'>
						<view class='det-ico-txt sender-ico'><text class='icon'>&#xe651;</text></view>
					</view>
					<view class='det-info'>
						<view class='det-info-top'>
							<view class='det-name'>{{logisticsInfo.sender_name}}</view>
							<view class='det-tel'>{{isShare==0?logisticsInfo.sender_mobile:sender_mobile}}</view>
						</view>
						<view class='det-address'>{{logisticsInfo.sender_province_name}} {{logisticsInfo.sender_city_name}}
							{{logisticsInfo.sender_exp_area_name}} {{logisticsInfo.sender_address}}
						</view>
					</view>
				</view>
				<view class='det-box'>
					<view class='det-ico' style="padding-right:0rpx;padding-left:16rpx;transform: rotate(180deg);transform-origin:50% 50%;">
						<view class='det-ico-txt receiv-ico'><text class='icon'>&#xe651;</text></view>
					</view>
					<view class='det-info'>
						<view class='det-info-top'>
							<view class='det-name'>{{logisticsInfo.receiver_name}}</view>
							<view class='det-tel'>{{isShare==0?logisticsInfo.receiver_mobile:receiver_mobile}}</view>
						</view>
						<view class='det-address'>{{logisticsInfo.receiver_province_name}} {{logisticsInfo.receiver_city_name}}
							{{logisticsInfo.receiver_exp_area_name}} {{logisticsInfo.receiver_address}}
						</view>
					</view>
				</view>
			</view>
			<view class="expDetail">
				<view v-if="detailData">
					<view class="detail-list" v-for="item in detailData" :key='item'>
						<view class="list-time">
							<view class="hour">{{item.hour}}</view>
							<view class="day">{{item.day}}</view>
						</view>
						<view class="list-dot" :class="index==0?'list-dot-first':''"></view>
						<view class="list-text"><text selectable='true'>{{item.AcceptStation}}</text></view>
					</view>
				</view>
				<view wx:else>
					<view class="noData"><text class='noData-icon'>&#xe684;</text>{{noData}}</view>
				</view>
				<view class="noData" v-if="noData==''"><text class='noData-icon'>&#xe610;</text>若有疑问可到网上查询哦！</view>
			</view>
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
		onShow:function(){
			this.version = getApp().globalData.version
		},
		onLoad: function(options) {
			//显示Loding
			var root = this;
			uni.showLoading({
				title: '数据加载中',
			})
			var para = options;
			this.param = para
			para.eps_order_code = para.logistic_code;
			Http.get('order_trace100', para).then(
				(res) => {
					uni.hideLoading();
					if (res.statusCode == 200) {
						var orderList = res.data.data.Traces;
						var logisticsInfo = res.data.data;
						root.logisticsInfo = res.data.data
						if (orderList) {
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
						} else {
							root.noData = '该单号暂无物流进展，若有疑问可到网上查询哦！'
						}
						if (para.state == 2) { //自己包裹时有电话号码，需要隐藏中间的一些数字
							var sender_mobile = logisticsInfo.sender_mobile;
							sender_mobile = sender_mobile.slice(0, 4) + '***' + sender_mobile.slice(sender_mobile.length - 4,
								sender_mobile.length);
							var receiver_mobile = logisticsInfo.receiver_mobile;
							receiver_mobile = receiver_mobile.slice(0, 4) + '***' + receiver_mobile.slice(receiver_mobile.length - 4,
								receiver_mobile.length);
							root.sender_mobile = sender_mobile
							root.receiver_mobile = receiver_mobile
						}
					} else {
						root.noData = '该单号暂无物流进展，若有疑问可到网上查询哦！'
					}
				}
			);
		},
		//用户点击右上角分享
		onShareAppMessage: function(res) {
			var logisticsInfo = this.logisticsInfo;
			var root = this;
			root.isShare = 1
			if (res.from === 'button') {
				// 来自页面内转发按钮
				console.log(res.target)
			}
			console.log(this.imageUrl);
			return {
				title: '运单号：' + (logisticsInfo.logistic_code == 'null' ? '无' : logisticsInfo.logistic_code),
				path: './logistics-info/logistics-info?logistic_code=' + logisticsInfo.logistic_code + '&&status=' + root.status +
					'&&eps_name=' + logisticsInfo.eps_name +
					'&&sender_city_name= ' + logisticsInfo.sender_city_name +
					'&&sender_name=' + logisticsInfo.sender_name +
					'&&sender_mobile=' + root.sender_mobile +
					'&&sender_province_name=' + logisticsInfo.sender_province_name +
					'&&sender_exp_area_name=' + logisticsInfo.sender_exp_area_name +
					'&&receiver_city_name= ' + logisticsInfo.receiver_city_name +
					'&&receiver_name=' + logisticsInfo.receiver_name +
					'&&receiver_mobile=' + root.receiver_mobile +
					'&&receiver_province_name=' + logisticsInfo.receiver_province_name +
					'&&receiver_exp_area_name=' + logisticsInfo.receiver_exp_area_name,
				success: function(res) {
					// 转发成功
					root.isShare = 0
				},
				fail: function(res) {
					// 转发失败
					root.isShare = 0
				}
			}
		},
		data() {
			return {
				orderNo: '',
				detailData: null,
				noData: '',
				logisticsInfo: {
					eps_pay_type_cname:'',
					sender_name:'',
					sender_mobile:'',
					sender_province_name:'',
					sender_city_name:'',
					sender_exp_area_name:'',
					sender_address:'',
					receiver_name:'',
					receiver_mobile:'',
					receiver_province_name:'',
					receiver_city_name:'',
					receiver_exp_area_name:'',
					receiver_address:'',
				},
				param: "",
				sender_mobile: '', //转发时需要把号码隐藏
				receiver_mobile: '', //转发时需要把号码隐藏
				isShare: 0, //是否处于转发状态
				version:''
			}
		},
		methods: {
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
				root.isShare = 1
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
							console.log('用户点击取消')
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

	.det-ico-txt image {
		width: 100%;
		height: 100%;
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
	}

	.det-name {
		margin-bottom: 4rpx;
		margin-right: 50rpx;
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
</style>

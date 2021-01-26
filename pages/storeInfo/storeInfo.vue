/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/17
* @Description:首页
*/
<template>
	<view>
		<!--顶部背景及广告-->
		<view class="bg-view-top">
			<!--banner广告-->
			<view class="banner" v-if="bannerList.banner.length != 0">
				<swiper style='height: 300rpx;' indicator-dots="true" autoplay="true" circular="true" interval="5000" duration="1500"
				 previous-margin="0px" next-margin="0px" indicator-active-color="#50A8FF" >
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
			<image v-else class='bg-image' src='/static/images/homebg.png'></image>
		</view>
		<!--顶部背景及广告-->
		<!--中部店铺信息-->
		<view class="center-1">
			<view class="logo">
				<image :src='shopinfo.logo_url'></image>
			</view>
			<view class='center-right'>
				<view class='centerView' style='margin-top:10rpx'>
					<view class='centerIcon' style='color:rgb(42, 146, 210)'>&#xe641;</view>
					<view class='centerValue'>{{shopinfo.site_name==''?'无':shopinfo.site_name}}{{shopinfo.ordersite_name==""?"":"("}}{{shopinfo.ordersite_name==""?"":shopinfo.ordersite_name}}{{shopinfo.ordersite_name==""?"":")"}}</view>
				</view>
				<view class='centerView' v-if='shopinfo.is_public != "0"'>
					<view class='centerIcon' style='color:rgb(226, 162, 42)'>&#xe62a;</view>
					<view class='centerValue'>{{shopinfo.site_tel==''?'无':shopinfo.site_tel}}</view>
				</view>
				<view class='centerView' v-if='shopinfo.is_public != "0"'>
					<view class='centerIcon' style='color:rgb(232, 71, 85)'>&#xe61b;</view>
					<view class='centerValue'>{{shopinfo.province==''?'无':shopinfo.province}} {{shopinfo.city==''?'':shopinfo.city}}
						{{shopinfo.area==''?'':shopinfo.area}} {{shopinfo.address=='' || shopinfo.address == 'undefined' ?'':shopinfo.address}}</view>
				</view>
			</view>
		</view>
		<!--中部店铺信息-->
		<!--  #ifdef  MP-WEIXIN -->
		<!--门店应用、足迹-->
		<view class='shopWrap' v-if="isshowfoot">
			<view class='shopListTop' v-if="shopList">
				<view class='shopListTop-icon outreach-icon iconfont icon-yingyongfuwuzhengchang'></view>
				<view>门店应用</view>
			</view>
			<view class='shopList' style='padding-bottom:22rpx;' v-if="shopList">
				<view class='shop' @tap='goshop' :data-shop="shopList">
					<view class='shopImgview'>
						<view class='shopImgCircle'>
							<image class='shopImg' :src="shopList.trade_logo?shopList.trade_logo:'../../static/images/link_logo.png'" mode="aspectFit"
							 :data-index='index'></image>
						</view>
					</view>
					<view class='shopName'>{{shopList.trade_name}}</view>
				</view>
			</view>
			<view class='shopListTop' v-if="traceList.length!=0">
				<view class='shopListTop-icon trace-icon iconfont icon-zuji1'></view>
				<view>足迹</view>
			</view>
			<view class='shopList' v-if="traceList.length!=0">
				<view class='shop' v-for="item in traceList" :key='item' @tap='goshop' :data-shop="item">
					<view class='shopImgview'>
						<view class='shopImgCircle'>
							<image class='shopImg' :src="item.app_id==undefined?(item.logo ? item.logo : '../../static/images/link_logo.png'):(item.trade_logo ? item.trade_logo : '/images/link_logo.png')"
							 mode="aspectFit" :data-index='index' :data-item='item'></image>
						</view>
					</view>
					<view class='shopName'>{{item.app_id?item.trade_name:item.name}}</view>
					<view class='shop-bg' v-if="item.app_id==undefined"></view>
				</view>
			</view>
		</view>
		<!--门店应用、足迹-->
		<!--  #endif -->
		<!--出品方样式组件-->
		<view>
			<bottom-producer color="#ccc" textBgColor="#eee" :version="version"></bottom-producer>
		</view>
		<!--出品方样式组件-->
		<!--底部菜单-->
		<view class='bottom'>
			<view class="bottom-view" style='color:#2882d8;'>
				<view class='bottom-view-image'>
					<image src='/static/images/toolbar_sel_icon01.png'></image>
				</view>
				<view class='bottom-view-text'>首页</view>
			</view>
			<view class="bottom-view" @click="goExpressIndex()">
				<view class='bottom-view-image'>
					<image src='/static/images/toolbar_icon02.png' style='width:66rpx;height:66rpx;'></image>
				</view>
				<view class='bottom-view-text'>新建包裹</view>
			</view>
			<view class='bottom-view' @click="goCheckExpress()">
				<view class='bottom-view-image'>
					<image src='/static/images/toolbar_icon03.png'></image>
				</view>
				<view class='bottom-view-text'>查包裹</view>
			</view>
		</view>
		<!--底部菜单-->
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js'
	import bottomProducer from '../../compomets/bottom-producer/bottom-producer.vue';
	export default {
		components: {
			bottomProducer
		},
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show');
			this.version = getApp().globalData.version;
		},
		onLoad: function() {
			//获取店铺信息
			this.getShopInfo();
			//获取banner广告 
			this.getBanners();
			//#ifdef MP-WEIXIN
			//判断是否显示足迹
			this.getisShowFoot();
			//获取门店应用信息
			this.getShop();
			//获取足迹
			this.getTrace();
			//#endif
		},
		data() {
			return {
				shopinfo: {
					is_public: 1, //是否显示地址、电话
					logo_url: '', //店铺logo图片
					site_name: '', //店铺名		
					site_tel: '', //店铺联系电话		
					province: '', //省
					city: '', //市
					area: '', //区/县
					address: '', //详细地址														
					ordersite_name: "", //下单点是否被禁用
				},
				bannerList: { //广告信息
					app_id: '', //跳转小程序ID
					banner: [], //广告图片地址
					id: '', //ID
					type: '', // 0：跳转小程序 1：跳转网页
					url: '' //跳转地址
				},
				isshowfoot: false, //是否显示足迹
				shopList: [], //门店应用列表
				traceList: [], //足迹列表
				version:''
			}
		},
		methods: {
			//跳转到主界面
			goExpressIndex() {
				uni.redirectTo({
					url: '../express/express'
				});
			},
			//跳转到查包裹
			goCheckExpress() {
				uni.redirectTo({
					url: '../checkExpress/checkExpress'
				});
			},
			//获取店铺信息
			getShopInfo() {
				uni.showLoading({
					title: '加载中',
				})
				var scene = uni.getStorageSync('scene');
				var root = this;
				Http.get('wxa_info', {
					p_uuid: scene
				}).then((res) => {
					if (res.data.success) {
						uni.hideLoading();
						var data = res.data.data;
						if (data.order_site != undefined && data.order_site != null) {
							//判断下单点是否被禁用
							this.$set(this.shopinfo, 'ordersite_name', data.order_site.site_name)
							if (data.order_site.status == 1) {
								this.$set(this.shopinfo, 'ordersite_name', data.order_site.site_name)
							}
						}
						this.$set(this.shopinfo, 'logo_url', data.site_pic_url == 'null' || data.site_pic_url == '' || data.site_pic_url ==
							undefined ? '/static/images/logo.png' : data.site_pic_url)
						this.$set(this.shopinfo, 'site_name', data.site_name == 'null' ? '' : data.site_name)
						this.$set(this.shopinfo, 'site_tel', data.site_tel == 'null' ? '' : data.site_tel)
						this.$set(this.shopinfo, 'province', data.province == 'null' ? '' : data.province, )
						this.$set(this.shopinfo, 'city', data.city == 'null' ? '' : data.city)
						this.$set(this.shopinfo, 'area', data.area == 'null' ? '' : data.area)
						this.$set(this.shopinfo, 'address', data.address == 'null' ? '' : data.address)
						this.$set(this.shopinfo, 'is_public', data.is_public == 'null' ? '' : data.is_public)
					} else {
						uni.hideLoading();
						this.$set(this.shopinfo, 'logo_url', '/static/images/logo.png')
						this.$set(this.shopinfo, 'site_name', '流通宝')
						this.$set(this.shopinfo, 'site_tel', '0592-5735632')
						this.$set(this.shopinfo, 'province', '福建省')
						this.$set(this.shopinfo, 'city', '厦门市')
						this.$set(this.shopinfo, 'area', '湖里区')
						this.$set(this.shopinfo, 'address', '航空商务广场')
					}
				}).catch(() => {
					uni.hideLoading();
                });
			},
			//获取banner广告
			getBanners() {
				Http.get('ads', {
					position: '1'
				}).then((res) => {
					if (res.data.success) {
						this.bannerList = res.data.data;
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
			goBanner: function(e) {
				let root = this;
				let url = e.currentTarget.dataset.url;
				if (root.bannerList.type == '1') {
					uni.navigateTo({
						url: '../bannerDetail/bannerDetail?url=' + url,
						success(res) {
							root.clickBanner(root.bannerList.id);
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
						console.log(res.data.data);
					}
				})
			},
			//#ifdef MP-WEIXIN
			//是否显示足迹模块
			getisShowFoot() {
				var root = this;
				Http.get('is_show_foot').then((res) => {
					if (res.data.success) {
						this.isshowfoot = res.data.data.is_show
					}
				})
			},
			//获取门店应用
			getShop() {
				var root = this;
				Http.get('get_foot_shop').then((res) => {
					if (res.data.success) {
						this.shopList = res.data.data
					}
				})
			},
			//获取足迹
			getTrace() {
				var root = this;
				Http.get('foot_mark', {
					'openid': uni.getStorageSync('openid')
				}).then((res) => {
					if (res.data.success) {
						this.traceList = res.data.data
					}
				})
			},
			//跳转到流通商城小程序
			goshop: function(e) {
				var root = this;
				var shopinfo = e.currentTarget.dataset.shop;
				if (shopinfo.app_id != undefined) {
					uni.showModal({
						title: '提示',
						content: '您是否想要跳到此应用',
						success: function(res) {
							if (res.confirm) {
								//外联应用和足迹的小程序，现无网页
								if (shopinfo.app_type == 0) {
									uni.navigateToMiniProgram({
										appId: shopinfo.app_id,
										path: shopinfo.trade_param ? 'pages/index/index?merchantid=' + shopinfo.trade_param : 'pages/index/index',
										extraData: {
											foo: 'bar',
											guid: shopinfo.trade_param
										},
										envVersion: 'develop',
										success(res) {
											console.log('跳转success');
										},
										fail(res) {
											uni.showModal({
												title: '提示',
												content: res.errMsg,
												showCancel: false,
											})
										}
									})
								} else if (shopinfo.app_type == 1) {
									uni.showModal({
										title: '提示',
										content: '暂不支持打开网页',
										showCancel: false,
									})
								} else if (shopinfo.app_type == 2) {
									uni.showModal({
										title: '提示',
										content: '暂不支持其他门店应用',
										showCancel: false,
									})
								}
							} else if (res.cancel) {
								console.log('用户点击取消')
							}
						}
					})
				} else {
					//足迹的未开通流通商城
					uni.showModal({
						title: '提示',
						content: '该商户未开通流通商城',
						showCancel: false,
					})
				}
			},
			//#endif
		}
	}
</script>

<style>
	page {
		width: 100%;
		font-family: '微软雅黑';
		background-color: #eeeeee;
		padding-bottom: 200rpx;
	}

	.bg-view-top {
		position: relative;
		width: 100%;
		height: 300rpx;
	}

	.bg-image {
		width: 100%;
		height: 100%;
	}

	.center-1 {
		display: flex;
		width: 100%;
		padding-top: 52rpx;
		padding-bottom: 20rpx;
		background: white;
	}

	.logo {
		height: 180rpx;
		width: 180rpx;
		margin-left: 32rpx;
		text-align: left;
		border-radius: 100rpx;
		overflow: hidden;
		border: 0.02mm solid #e8e8e8;
	}

	.logo image {
		height: 180rpx;
		width: 180rpx;
	}

	.center-right {
		width: calc(100% - 212rpx);
	}

	.centerView {
		display: flex;
		margin: 30rpx 40rpx;
		font-size: 30rpx;
		line-height: 30rpx;
	}

	.centerIcon {
		font-family: iconfont;
		margin: 0 10rpx;
		margin-right: 26rpx;
		font-size: 16px;
	}

	.centerValue {
		color: #666;
		font-size: 16px;
	}

	.shopWrap {
		background: white;
		margin-top: 6px;
	}

	.shopListTop {
		display: flex;
		position: relative;
		height: 64rpx;
		color: #333;
		font-size: 34rpx;
		align-items: center;
	}

	.shopListTop-icon {
		height: 64rpx;
		line-height: 64rpx;
		margin-left: 32rpx;
		margin-right: 12rpx;
		font-size: 34rpx;
	}

	.trace-icon {
		color: #4fae50;
	}

	.outreach-icon {

		color: #f34637;
		font-size: 32rpx
	}

	.shopList {
		display: flex;
		flex-wrap: wrap;
		width: calc(100% - 30rpx);
		padding: 20rpx 15rpx;
		background: white;
		padding-bottom: 40rpx;
		padding-top: 6rpx;
	}

	.shop {
		position: relative;
		width: 220rpx;
		margin: 0rpx 10rpx;
		padding: 35rpx 0 30rpx 0;
		font-size: 28rpx;
		border-radius: 8px;
		overflow: hidden;
		color: #333;
		margin-top: 10rpx;
		box-shadow: 0 0 1px 1px #ddd;
		margin-bottom: 6px;
	}

	.shop-bg {
		position: absolute;
		top: 0;
		left: 0;
		z-index: 1;
		width: 100%;
		height: 100%;
		background: rgba(60, 60, 60, 0.4);
	}

	.shopImgview {
		text-align: center;
		height: 100rpx;
	}

	.shopImgCircle {
		display: inline-block;
		height: 100rpx;
		width: 180rpx;
		text-align: center;
		overflow: hidden;
	}

	.shopImg {
		width: 100%;
		height: 100rpx;
	}

	.shopName {
		padding: 6px 4rpx 0 4rpx;
		text-align: center;
		font-size: 28rpx;
		line-height: 36rpx;
		-o-text-overflow: ellipsis;
		text-overflow: ellipsis;
		overflow: hidden;
		white-space: nowrap;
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
		z-index: 100;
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

	.banner image {
		width: 100%;
		height: 100%;
	}
</style>

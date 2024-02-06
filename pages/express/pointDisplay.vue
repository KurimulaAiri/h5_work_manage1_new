<template>
	<view class="point_set">
		<!-- 寄件点显示 -->
		<view class="point_display">
			<view class="tit">
				寄件点显示
			</view>
			<view class="point_change">
				<view class="chang_item " @tap="site_display = 1">
					<image class='chang_item_icon'
						:src=" site_display == 1  ? require('../../static/images/chang_item2.png') : require('../../static/images/chang_item1.png') ">
					</image>
					显示全部寄件点
				</view>
				<view class="chang_item" @tap="site_2()">
					<image class='chang_item_icon'
						:src=" site_display == 2  ? require('../../static/images/chang_item2.png') : require('../../static/images/chang_item1.png') ">
					</image>
					仅显示定位最近的寄件点
				</view>
				<view class="chang_item" @tap="site_display = 3">
					<image class='chang_item_icon'
						:src=" site_display == 3  ? require('../../static/images/chang_item2.png') : require('../../static/images/chang_item1.png') ">
					</image>
					自定义（显示选中的寄件点）
				</view>
				<!-- 寄件点 -->
				<view class="pointList" v-if="DeliveryPointList.length > 0">
					<view v-for="(item, index) in DeliveryPointList" :key='item.id' @tap="chang_PointCheck(index)">
						<image class='point_change_icon'
							:src=" item.Check == true  ? require('../../static/images/point_change2.png') : require('../../static/images/point_change1.png') ">
						</image>
						<view class="point-item">
							<view class="point-logo">
								<image class='point-logoimg' :src="item.site_pic_url || logo_url"></image>
							</view>
							<view class="point-name">
								<view>{{item.site_name}}</view>
							</view>
						</view>
					</view>

				</view>

			</view>
		</view>

		<!-- 寄件点定位提醒 -->
		<view class="Location_display">
			<view class="tit">
				寄件点定位提醒
			</view>
			<view class="Location_Reminder">
				定位提醒
				 <icon @click="Locationpop = true" style="vertical-align: super;    padding-left: 20rpx;" type="info" size="16"/>
				<image @tap="changeReminder" class='Location_Reminder_icon'
					:src=" location_notice == 1  ? require('../../static/images/2_btn_6@2x.png') : require('../../static/images/2_btn_5@2x.png') ">
				</image>
			
				<view class="install_reminder" v-if="Locationpop == true">
					打开后，每次进入寄件点页面根据您当前定位推荐最近的寄件点。（精确到市）
					<view class="install_konw" @tap="Locationpop = false">
						我知道了
					</view>
				</view>
			</view>
			
			<view class="Location_tx">
				(获取定位手机需打开“定位”功能以及企业微信应用是否有“定位/位置”应用权限。)
			</view>

		</view>

		<!-- 保存 -->

		<button class="set_button" :loading="btnLoading" @tap="Post_wx_work_user_config()">
			保存
		</button>


	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		data() {
			return {
				btnLoading: false,
				logo_url: require('../../static/images/jjd-icon.png'), //默认logo
				DeliveryPointList: [], //寄件点列表
				site_display: '1', //寄件点显示设置，1显示全部寄件点，2仅显示最近的寄件点，3自定义显示选中寄件点
				site_id_list: '', //寄件点ids
				location_notice: '', //定位提醒，1提醒，0不提醒
				add_ids: [], //增加勾选ids
				delete_ids: [], //取消勾选ids
				Locationpop: false, //定位提示弹出


			}
		},
		onShow: function(options) {
			this.getPointList() //寄件点列表
		},

		methods: {
			//点击仅显示定位最近的寄件点事件
			site_2(){
				this.site_display  = 2
				uni.showToast({
					title: '请打开手机定位和应用定位权限',
					icon: 'none',
					duration: 2000
				})
			},

			//寄件点列表
			getPointList: function() {
				Http.get('sender_site_list', {
					state: uni.getStorageSync('sceneFirst'),
					openid: uni.getStorageSync('openid'),
					load_all: true
				}).then((res) => {
					if (res.data.success) {

						this.DeliveryPointList = res.data.data.site_list
						console.log('寄件点列表', this.DeliveryPointList)
						this.get_wx_work_user_config() //获取企业微信寄件点设置
					} else {
						uni.showToast({
							title: res.data.message,
							icon: 'none',
							duration: 2000
						})

					}
				});
			},
			//获取企业微信寄件点设置
			get_wx_work_user_config() {
				var root = this
				Http.get('wx_work_user_config', {
					openid: uni.getStorageSync('openid'),
				}).then((res) => {
					if (res.data.success) {
						root.site_display = res.data.data.site_display
						root.site_id_list = res.data.data.siteIdList
						root.location_notice = res.data.data.location_notice

						root.DeliveryPointList.forEach(function(item, idx) {
							if (root.site_id_list.indexOf(item.id) == -1) {
								item.Check = false
							} else {
								item.Check = true
							}
						})
						console.log('root.DeliveryPointList', root.DeliveryPointList)

					} else {

					}
				})
			},
		
			//保存企业微信寄件点设置
			Post_wx_work_user_config() {
				var root = this
				var data = root.DeliveryPointList
				root.btnLoading = true;
				//增加勾选ids---取消勾选ids
				root.add_ids = []
				root.delete_ids = []
				for (let i = 0; i < data.length; i++) {
					if (data[i].Check) {
						root.add_ids.push(data[i].id);
					} else {
						root.delete_ids.push(data[i].id);
					}
				}
				console.log('root.add_ids---', root.add_ids, )
				console.log('root.delete_ids---', root.delete_ids)
				Http.post('wx_work_user_config', {
					openid: uni.getStorageSync('openid'),
					site_display: root.site_display,
					location_notice: root.location_notice,
					add_ids: root.add_ids,
					delete_ids: root.delete_ids,
				}).then((res) => {
					uni.showToast({
						title: res.data.message,
						icon: 'none',
						duration: 2000
					})
					if (res.data.success) {
						root.get_wx_work_user_config()
						// setTimeout(
						// 	root.go_SelectDeliveryPoint()
						// , 5000);
						
					}
					
					
					root.btnLoading = false;
				})
			},

			//修改自定义寄件点勾选字段
			chang_PointCheck(index) {
				var root = this
				var data = root.DeliveryPointList

				if (!(root.site_display == 3)) {
					uni.showToast({
						title: '请先选择自定义（显示选中的寄件点）',
						icon: 'none',
						duration: 2000
					})
				} else {
					if (data[index].Check) {
						this.$set(data[index], 'Check', false)

					} else {
						this.$set(data[index], 'Check', true)
					}
					this.$forceUpdate();
				}






			},
			//修改定位提示
			changeReminder() {
				if (this.location_notice == 0) {
					this.location_notice = 1
				} else {
					this.location_notice = 0
				}
			},

			//去管理员页面
			go_SelectDeliveryPoint(){
				
					uni.navigateTo({
				url: '../express/SelectDeliveryPoint',
					})
				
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

	.point_display,
	.Location_display {
		width: 700rpx;
		height: auto;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin: 30rpx auto;

	}

	.point_set .tit {
		font-size: 34rpx;
		font-weight: bold;
		line-height: 34rpx;
		color: #333333;
		padding: 20rpx 30rpx;
		border-bottom: 1px solid #e2e2e2;
		margin-bottom: 40rpx;
	}

	.point_change {
		padding: 0 30rpx;
	}

	.point_change .chang_item {
		font-size: 30rpx;
		line-height: 30rpx;
		letter-spacing: 1px;
		color: #333333;
		margin-bottom: 30rpx;

	}

	.chang_item_icon {
		width: 30rpx;
		height: 30rpx;
		display: inline-block;
		padding-right: 8rpx;
		    bottom: -6rpx;
	}


	.pointList {
		display: flex;
		flex-wrap: wrap;
		padding-left: 36rpx;
		justify-content: space-between;
		overflow-x: hidden;
	}

	.point-item {
		width: 250rpx;
		height: 80rpx;
		line-height: 80rpx;
		background-color: #f4f4f4;
		border-radius: 10px;
		margin-bottom: 10px;
		position: relative;
		display: inline-block;


	}

	.point-logo {
		width: 50rpx;
		height: 50rpx;
		border-radius: 50%;
		display: inline-block;
		margin: 14rpx 20rpx;
	}

	.point-logoimg {
		width: 50rpx;
		height: 50rpx;
		background-color: #2882d8;
		border-radius: 50%;
		display: block;

	}

	.point-name {
		display: inline-block;
		vertical-align: top;
		font-size: 24rpx;
		color: #666666;
		width: 140rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.point_change_icon {
		width: 30rpx;
		height: 30rpx;
		display: inline-block;
		    bottom: 8rpx;
		padding-right: 10rpx;
	}

	.Location_Reminder {
		color: #333;
		padding: 0 30rpx;
		font-size: 30rpx;
		margin-bottom: 30rpx;
		position: relative;
	}

	.Location_Reminder_icon {
		width: 68rpx;
		height: 40rpx;
		    bottom: -8rpx;
		margin-left: 20rpx;
	}

	.Location_tx {
		color: #999999;
		padding: 0 30rpx;
		font-size: 30rpx;
		padding-bottom: 40rpx;
	}

	.set_button {
		width: 360rpx;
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
	}
	.install_reminder {
		position: absolute;
		background-color: rgba(0, 0, 0, 1);
		color: #ffffff;
		font-size: 26rpx;
		width: 530rpx;
		top: 70rpx;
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
		left: 138rpx;
	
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
	
</style>

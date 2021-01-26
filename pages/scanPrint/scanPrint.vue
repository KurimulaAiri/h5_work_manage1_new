/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/31
* @Description:扫码打印
*/
<template>
	<view>
		<view class="listBox">
			<view class='listBox-topcircle'></view>
			<view class='listBox-bottomcircle'></view>
			<image class="scan_code_style" :src="print_scan_data.url"></image>
			<view class="title_1">请将二维码置于打印机扫描框扫描打印快递单</view>
			<view class="title_2">（仅支持KDM1200打印机）</view>
			<view class="lier">
				<view class="btn_flex">
					<!-- #ifndef APP-PLUS || H5 || MP-QQ -->
					<button  v-if="shareData.logistic_code"  class="c_btn" style=" margin-right: 25rpx; "    open-type="share" hover-start-time="1500">
						分享单号
					</button>
						<!-- #endif -->
				<button class='c_btn' style='background-color:#3c9afd !important;' type='primary' @tap='back'>返回</button>
				</view>
				<view class="title_3">温馨提示：返回后，包裹将会保存到我的包裹页面中。</view>
			</view>
		</view>
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js'
	export default {
		onLoad: function(options) {
			//下单成功--进入扫码打印
			
			
			if (options.print_scan_data) {
				this.print_scan_data = JSON.parse(options.print_scan_data)
				this.shareData = this.print_scan_data.data
			}
			//我的包裹点击扫码打印--进入扫码打印
			if (options.order_id) {
				this.order_id = options.order_id
			}
			console.log(options.order_id)
		},
		onShow: function() {
			/**
			 * 获取订单的打印二维码图片
			 */
			if (this.order_id) {
				uni.showLoading({
					title: '加载中...',
				})
				Http.post('get_order_qr_code', {
					id: this.order_id,
				}).then((res) => {
					if (res.data.success) {
						uni.hideLoading();
						this.print_scan_data = res.data.data
						this.shareData = this.print_scan_data.data
					}
				});
			}
		},
		
		//用户点击右上角分享
		onShareAppMessage: function(res) {
			
			console.log('this.logisticsInfo---用户点击右上角分享',shareItem)
			var root = this;
			var shareItem = root.shareData;
			if (res.from === 'button') {
				// 来自页面内转发按钮
				console.log(res.target)
			}
			
			return {
				title: '运单号：' + (shareItem.logistic_code == 'null' ? '无' : shareItem.logistic_code),
				path: '/pages/checkExpress/logistics-info/logistics-info?logistic_code=' + shareItem.logistic_code + '&&status=' + shareItem.status +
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
				
				},
				fail: function(res) {
					// 转发失败
			
				}
			}
			 console.log('path',path)
		},
		
		
		data() {
			return {
				print_scan_data: '', //扫码打印数组
				order_id: '' ,//订单id
				shareData: '' ,//分享参数
				
			}
		},
		methods: {
			//返回上一级页面
			back: function() {
				uni.navigateBack({
					delta: 2
				})
			}
		}
	}
</script>

<style>
	page {
		width: 100%;
		font-family: '微软雅黑';
		background-color: #dedede;
		overflow: hidden;
	}

	.listBox {
		padding-top: 5px;
		position: absolute;
		height: 95%;
		width: 95%;
		margin: 20rpx;
		background-color: white;
		border-radius: 15rpx
	}

	.listBox-topcircle {
		position: absolute;
		right: -16rpx;
		bottom: calc(35% - 10%);
		width: 32rpx;
		height: 32rpx;
		border-radius: 15rpx;
		background-color: #dedede;
	}

	.listBox-bottomcircle {
		position: absolute;
		left: -16rpx;
		bottom: calc(35% - 10%);
		width: 32rpx;
		height: 32rpx;
		border-radius: 15rpx;
		background-color: #dedede;
	}

	.scan_code_style {
		width: 90%;
		height: 50%;
		margin: 40rpx
	}

	.lier {
		border-top: 1rpx dashed #a7aaac;
		position: absolute;
		width: 95%;
		bottom: 0rpx;
		margin-left: 16rpx;
		height: 26%;
		display: flex;
		justify-content: center;
	}

	.title_1 {
		font-size: 12pt;
		color: rgb(51, 51, 51);
		text-align: center
	}

	.title_2 {
		font-size: 12pt;
		color: rgb(153, 153, 153);
		text-align: center;
		margin-top: 5rpx
	}

	.title_3 {
		color: rgb(40, 130, 216);
		font-size: 10pt;
		text-align: center;
		width: 90%;
		background-color: rgba(40, 130, 216, 0.1);
		padding: 20rpx 15rpx 20rpx 15rpx;
		margin: 20rpx;
		border-radius: 15rpx;
		position: absolute;
		bottom: 0rpx
	}

	.c_btn {
		width: 300rpx;
		height: 90rpx;
		border-radius: 45rpx;
		margin-top: 8%;
		background-color: #3c9afd !important;
		color: #fff;
	}
	.btn_flex{
		display: flex;
		justify-content: space-around;
		
	}
</style>

<template>
	<view>
		<view class="head">
			<view class="t1">{{(month)}}月累计支出(元)</view>
			<view class="t2">{{record.sum}}</view>
			<view class="t3"></view>
			<view class="t4">寄件运费{{record.freight}}元，退款{{record.refund}}元</view>
		</view>
		<view>
			<view class="select"  >
				<picker mode="date"  fields ="month" :value="month" @change="bindTimeChange">
					<text>账单月份：</text><text>{{month}}</text><text class="down">&#xe9a3;</text>
				</picker>	
			</view>
			<view class="box" v-if="orderList.length >  0">
				<view class="item"  v-for="(item, index) in orderList" :key="index">
					<view class="left">
						<view>
							<image :src="item.logo" style="width: 64rpx; height: 64rpx;"></image>
						</view>
						<view style="margin-left: 20rpx;">
							<view class="left_t1">{{item.logistic_code}}</view>
							<view class="left_t2">{{item.order_time}}</view>
						</view>
					</view>
					<view class="right">
						<view class="right_t1">{{item.status}}</view>
						<view class="right_t2">{{item.price}}</view>
					</view>
				</view>
			</view>
			
			<!-- 没有查件记录-->
			<view v-if="orderList.length == 0" style="text-align: center;">
				<image class="no_records" src="../../static/images/1_image@2x.png" mode=""></image>
				<view  class="no_records_msg">亲，您还没有订单记录~</view>
			</view>
			<!-- 没有查件记录-->
			
			<view class='loading-box'>
				<view class="loading" v-if="searchLoading">正在加载...</view>
			</view>
		</view>
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onShow: function(options) {
			
			this.month = new Date().getFullYear() + '-' + '0' + (new Date().getMonth() + 1)
			this.getOrderList()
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
			let root = this;
			root.searchPageNo = 1;
			root.searchComplete = false;
			root.orderList = [];
			root.searchLoading = false;
			uni.showLoading({
				title: '刷新中',
				mask: true
			})
			root.getOrderList();
			
		},
		data() {
			return {
				orderList: [], //我的包裹列表数据
				searchPageNo: 1, //设置加载的第几次 默认是第一次
				searchLoading: false,
				searchComplete: false, //全部加载
				month:'',//查找月份
				
				record:'',//账户进而消息

			}
		},
		methods: {
			//查询包裹订单数据
			getOrderList() {
				let root = this;
				let searchInfo = {}
				searchInfo.page = root.searchPageNo;
				searchInfo.month = root.month;
				searchInfo.source = 1;
				console.log('searchInfo', searchInfo);
				Http.get('get_order_list', searchInfo).then((res) => {
					if (res.data.success) {
						root.record =  res.data.data.record
						let data = res.data.data.data;
						//如果第一次加载没有数据则显示没有数据
						if (root.searchPageNo == 1 && data.length == 0) {
							root.orderList = [];
							root.searchComplete = true;
							root.searchLoading = false;
							uni.hideLoading();
							return false;
						}
						//如果加载结果的length < page_size 则是最后一次加载
						if (data.length < res.data.page_size) {
							root.searchComplete = true; //加载完毕
							console.log('-----',root.searchComplete)
						}
						if(root.searchPageNo == 1){
							root.orderList = data;
						}else if(data.length > 0){
							root.orderList = root.orderList.concat(data);
						}
						console.log('root.orderList',root.orderList)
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
			
			//搜索月份实际
			bindTimeChange: function(option) {
				this.month = option.detail.value;
				console.log('mouth',this.month)
				this.searchPageNo = 1;
				this.searchComplete = false;
				this.orderList = [];
				this.searchLoading = false;
				this.getOrderList()
			},



		}
	}
</script>

<style>
	page {
		background: #f4f4f4;
	}

	.head {
		width: 100%;
		height: 300rpx;
		/* border: 1px solid red; */
		background-image: url(../../static/images/9bg@2x.png);
		background-size: 100% 100%;
		background-repeat: no-repeat;
		color: #fff;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.select {
		height: 80rpx;
		font-size: 30rpx;
		line-height: 80rpx;
		color: #333333;
		margin-left: 25rpx;
	}

	.down {
		font-family: iconfont;
		color: #333333;
		font-size: 35rpx;

	}

	.t1 {
		font-size: 30rpx;
	}

	.t2 {
		margin-top: 20rpx;
		font-size: 48rpx;
		font-weight: bold;
	}

	.t3 {
		margin-top: 20rpx;
		width: 380rpx;
		height: 50rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		opacity: 0.1;
	}

	.t4 {
		font-size: 24rpx;
		margin-top: -40rpx;
	}

	.box {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
	}

	.item {
		width: 700rpx;
		height: 140rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin-bottom: 20rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.left {
		margin-left: 30rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.right {
		margin-right: 30rpx;
		text-align: right;
	}

	.left_t1 {
		font-size: 30rpx;
		color: #333333;
	}

	.left_t2 {
		margin-top: 26rpx;
		font-size: 24rpx;
		color: #999999;
	}

	.right_t1 {
		font-size: 30rpx;
		color: #2882d8;
	}

	.right_t2 {
		margin-top: 21rpx;
		font-size: 24rpx;
		color: #df1515;
	}
	.right_t1_{
		font-size: 30rpx;
		color: #999999;
	}
	.right_t2_{
		margin-top: 21rpx;
		font-size: 24rpx;
		color: #999999;
	}
</style>

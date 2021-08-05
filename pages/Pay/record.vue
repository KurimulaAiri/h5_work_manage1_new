<template>
	<view>
		<view class="search-btns">
			<view class="search-btn">
				<picker @change="bindPickerChange" :value="TypeIndex" :range="recordType">
					{{recordType[TypeIndex]}} <text class="down">&#xe9a3;</text>
				</picker>
			</view>
			<view class="search-btn">
				<picker mode="date" fields="month" :value="month" @change="bindTimeChange">
					{{month}} <text class="down">&#xe9a3;</text>
				</picker>
			</view>
		</view>

		<view class="record_wrap" v-for="(items,index) in recordList" :key="index">
			<view class="record_year"> {{items.year}}年</view>
			<view class="record_item" v-for="(item,i) in items.orderlist" :key="i" @click="doPay(item)">
				<view class="left">
					<view class="item_order">{{item.order}}</view>
					<view class="item_time">{{item.time}}</view>
				</view>
				<view class="right">
					<view class="item_money">{{item.money}}</view>
					<view class="item_msg">{{item.msg}}</view>
				</view>
			</view>
		</view>


	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onShow: function(options) {
			this.getAllList()
		},
		//下拉刷新
		onPullDownRefresh: function() {
			this.getAllList()	
		},
		data() {
			return {
				recordList: [], //记录订单数组
				month: '全部月份', //月份
				recordType: ['全部状态','待支付', '交易成功','交易关闭'], //状态 0:未付款；1已付款； 3订单关闭
				TypeIndex: 0, //状态下标 0-0  1-1  2-3
				status: '0,1,3', //查询状态

			}
		},
		methods: {
			//搜索月份实际
			bindTimeChange: function(option) {
				this.month = option.detail.value;
				this.recordList = [];
				this.getRecordList()

			},
			bindPickerChange: function(option) {
				console.log('picker发送选择改变，携带值为', option.target.value)
				this.TypeIndex = option.target.value
				if (this.TypeIndex == 0) {
					this.getAllList() //全部 0 1 3
				} else if (this.TypeIndex == 1) {
					this.getUnpaidList() //待支付  0
			
				} else if (this.TypeIndex == 2) {
							this.getSucceedList() //交易成功  1
				}  else if (this.TypeIndex == 3) {
					this.getCloseList() //交易关闭 3
				}
			},
			//查询记录
			getRecordList(){
				var root = this
 				Http.post('getPayRecord',{
					status:this.status,
					month:this.month
				}).then((res) => {
					if (res.data.success) {
						root.recordList = res.data.data.orderlist
					}else{
						uni.hideLoading();
						uni.showModal({
							title: '提示',
							content: res.data.message,
							
						})
					}
				})
			},

	

			//全部 0 1 3
			getAllList() {
				this.status = '0,1,3';
				this.recordList = [];
				this.getRecordList();
			},
			//交易成功 1
			getSucceedList() {
				this.status = '1';
				this.recordList = [];
				this.getRecordList();
			},
			//待支付 2
			getUnpaidList() {
				this.status = '0';
				this.recordList = [];
				this.getRecordList();
			},
			//交易关闭 3
			getCloseList() {
				this.status = '3';
				this.recordList = [];
				this.getRecordList();
			},
			
			//充值
			doPay(item){
				var root = this
				if (item.status == 0) {
					Http.post('initPay', {
						order_no:item.order
					}).then((res) => {
						root.PayMsg =  res.data.data
						window.location.href = root.PayMsg.url
					})
				}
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
	}

	.search-btns {
		width: 750rpx;
		height: 80rpx;
		background-color: #ffffff;
		padding: 25rpx 128rpx;
		box-sizing: border-box;
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;

	}

	.search-btn {
		font-size: 30rpx;
		color: #333333;
	}

	.search-btn .down {
		font-family: iconfont;
		color: #333333;
		font-size: 35rpx;
	}

	.record_wrap {
		margin: 0 25rpx;
	}

	.record_year {
		font-size: 30rpx;
		font-weight: bold;
		color: #333333;
		margin-bottom: 20rpx;
	}

	.record_item {
		width: 700rpx;
		height: 140rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin-bottom: 20rpx;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 32rpx 30rpx;
		box-sizing: border-box;
	}

	.item_order {
		font-size: 30rpx;
		color: #333333;
		/* font-weight: bold; */
		margin-bottom: 10rpx;
	}

	.item_time {
		font-size: 24rpx;
		color: #999999;
	}

	.item_money {
		font-size: 48rpx;
		color: #2882d8;
		font-weight: bold;
		margin-bottom: 10rpx;
	}

	.item_msg {
		font-size: 24rpx;
		color: #333333;
	}

	.right {
		text-align: right;
	}
</style>

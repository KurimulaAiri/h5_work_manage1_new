<template>
	<view>
		<view class="search-btns">
			<view class="search-btn">
				全部状态 <text class="down">&#xe9a3;</text>
			</view>
			<view class="search-btn">
				全部月份 <text class="down">&#xe9a3;</text>
			</view>
		</view>

		<view class="record_wrap" v-for="(items,index) in recordList" :key="index">
			<view class="record_year"> {{items.year}}年</view>
			<view class="record_item" v-for="(item,i) in items.orderlist" :key="i">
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
	export default {
		data() {
			return {
				recordList: [{
						year: '2021',
						orderlist: [{
								order: 'S20021234467895',
								time: '02-11 10:02',
								money: '-50',
								msg: '交易成功'
							},
							{
								order: 'S20021234467895',
								time: '02-11 10:02',
								money: '-50',
								msg: '待支付'
							},
							{
								order: 'S20021234467895',
								time: '02-11 10:02',
								money: '-50',
								msg: '交易关闭'
							},
						]
					},
					{
						year: '2020',
						orderlist: [{
								order: 'S20021234467895',
								time: '02-11 10:02',
								money: '-50',
								msg: '交易成功'
							},
							{
								order: 'S20021234467895',
								time: '02-11 10:02',
								money: '-50',
								msg: '待支付'
							},
							{
								order: 'S20021234467895',
								time: '02-11 10:02',
								money: '-50',
								msg: '交易关闭'
							},
						]
					},
				]
			}
		},
		methods: {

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
	.record_wrap{
		margin: 0 25rpx;
	}
	.record_year{
		font-size: 30rpx;
		font-weight: bold;
		color: #333333;
		margin-bottom: 20rpx;
	}
	.record_item{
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
	
	.item_order{
			font-size: 30rpx;
			color: #333333;
			font-weight: bold;
			margin-bottom: 10rpx;
	}
	.item_time{
			font-size: 24rpx;
			color: #999999;
	}
	.item_money{
			font-size: 48rpx;
			color: #2882d8;
			font-weight: bold;
			margin-bottom: 10rpx;
	}
	.item_msg{
			font-size: 24rpx;
				color: #333333;
	}
	.right{
		text-align: right;
	}
</style>

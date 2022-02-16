<template>
	<view>
		  <view class="tit">无月结：在线支付运费，由公司管理员统一充值，员工下单寄件时预先从账户余额中冻结运费，快递员揽件成功后扣除实际运费</view>
		  <!-- <view class="tit">无月结处于内测阶段,如需体验请联系客服：<a href='tel:0592-5735632'>0592-5735632</a></view> -->
	
		<view class="exp_box" style="margin-bottom: 80rpx;">
			<view class="exp_tit">
				<text class="icon">&#xe9f6;</text>支持<text class="bold">在线支付</text>的快递公司
			</view>
			<view class="exp_items">
				 <view class="exp_item">
				 	  <image  class="img" src="../../static/images/logo/logo_sf.png" mode=""></image>
					  <view class="name">顺丰速运</view>
					  <view class="nc">
					  		(内测中)
					  </view>
				 </view>
			</view>
		</view>
		 
		 <view class="exp_box">
		 	<view class="exp_tit">
		 		<text class="icon">&#xe9f7;</text>支持<text class="bold">线下支付</text>的快递公司
		 	</view>
		 	<view class="exp_items exp_items2"  >
		 		 <view class="exp_item">
		 		 	  <image  class="img" src="../../static/images/logo/logo_sf.png" mode=""></image>
		 			  <view class="name">顺丰速运</view>
		 		 </view>
				 <view class="exp_item">
				 	  <image  class="img" src="../../static/images/logo/logo_jd.png" mode=""></image>
				 		 			  <view class="name">京东快递</view>
				 </view>
				 <view class="exp_item">
				 	  <image  class="img" src="../../static/images/logo/logo_db.png" mode=""></image>
				 		 			  <view class="name">德邦快递</view>
				 </view>
		 	</view>
		 </view>
		  
		  
		  <!-- 下一步 -->
		    <view class="next" @click="goNext()">
		    	 下一步
		    </view>
		   <!-- 下一步 -->
		  
		  
		  
		  
		  
		  
		  
		  
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onShow:function(){
			//获取分享寄件参数
			this.getSetData()
		},

		data() {
			return {
				showSet:true,
					SetData:'',//分享寄件中设置的参数 获取id
			}
		},
		methods: {
			goNext(){
				//是在为只显示无月结
				this.SetMonth_select()
				uni.setStorageSync('isMouth_code', 1); //无月结账号进入， 用于弹出信息
				uni.navigateTo({
					url: './ready_go',
				})
			},
			
			//获取分享寄件中设置的参数
			getSetData(){
				
				Http.get('wxa_pic').then((res) => {
					if (res.data.success) {
						this.SetData = res.data.data
					}
				}).catch(() => {
					
				});
			},
			
			//设置 month_select   0  两个都显示   1 月结   2无月结   为 2 只显示无月结
			SetMonth_select(){
				Http.put('wxa_pic', {
					id: this.SetData.id,
					month_select: 2,
				}).then((res) => {
					if (res.data.success) {
						console.log('设置 month_select  为 1 月结')
					}
				}).catch(() => {
					
				});
			},
		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		font-family: '微软雅黑';
		background-color: #FFFFFF;
	}
.tit{
			width: 100%;
			background: rgba(40, 130, 216, 0.1);
			font-size: 24rpx;
			color: #2882d8;
			line-height: 30rpx;
			text-align: left;
			padding: 20rpx 40rpx;
			box-sizing: border-box;
}
.tit a{
	color: #2882d8;
	text-decoration: none;
}

.next{
	position: absolute;
		width: 360rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		left: 195rpx;
		bottom: 40rpx;
		text-align: center;
		line-height: 80rpx;
			font-size: 30rpx;
			color: #ffffff;
			font-weight: bold;
}

.exp_box{
	margin: 40rpx 25rpx;
	width: 700rpx;
}
.exp_tit{
	font-size: 32rpx;
		color: #333333;
		text-align: center;
		font-weight: bold;
		position: relative;
}
.exp_tit .icon{
	font-family: iconfont;
	font-size: 38rpx;
	color: #2882d8;
	padding-right: 10rpx;
}
.exp_tit .bold{
	font-size: 38rpx;
	color: #2882d8;
}
.exp_tit::after{
	    display: block;
	    width: 130rpx;
		border-top: 2rpx  dotted #2882d8;;
	    content: "";
	    position: absolute;
	    left: 0;
	    top: 25rpx;
}
.exp_tit::before{
	    display: block;
	    width: 130rpx;
		border-top: 2rpx  dotted #2882d8;;
	    content: "";
	    position: absolute;
	    right: 0;
	    top: 25rpx;
}
.exp_items{
	margin: 30rpx 0;
	display: flex;
	justify-content: space-around;
}
.exp_item{
	width: 220rpx;
		height: 160rpx;
		background-color: #f4f4f4;
		border-radius: 20rpx;
		text-align: center;
}
.exp_item .img{
	width: 64rpx;
		height: 64rpx;
		margin-top: 24rpx;
}
.exp_item .name{
		font-size: 30rpx;
		color: #333333;
		font-weight: bold;
}
.exp_items2 {
	justify-content: space-between;
}
.nc{
	color: #2882d8;
	margin-top: 30rpx;

}
</style>

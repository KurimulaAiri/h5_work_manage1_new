<template>
	<view>
		  <view class="tit">自有月结：已和快递公司签订月结协议，可通过绑定月结账号下单</view>
		  
		  <view class="tbr_box">
		  	  <view class="tbr_item active " >快递</view>
			  <view class="tbr_item">快运</view>
		  </view>
		  
		  <!-- 循环快递 -->
		  <view class="Setexp_items">
			  
			  
		  	   <view class="Setexp_item">
		  	   	   <view class="Setexp_item_top">
		  	   	   	    <view class="name_img">
		  	   	   	    	<image class="Setexp_item_img" src="../../static/images/logo/logo_ems.png" mode=""></image>
							<view class="name">EMS</view>
		  	   	   	    </view>
						<view class="checkbox">
							<checkbox  style="transform: scale(0.8);"/>
						</view>
		  	   	   </view>
				   <view class="Setexp_item_line"> </view>
				   <view class="Setexp_item_bottom">
				   	    <view class="bottom_msg">
				   	    	 <view class="bottom_msg_item">
				   	    	   <view class="msg_name">网点名称 </view><view class="msg_news">高崎网点</view>
				   	    	 </view>
							 <view class="bottom_msg_item">
							   <view class="msg_name">大客户账号</view><view class="msg_news">123456789 </view>
							 </view>
							 <view class="bottom_msg_item">
							   <view class="msg_name">密码</view><view class="msg_news">987654321 </view>
							 </view>
				   	    </view>
						<view class="Setexp_item_do">
							<view class="do_item">
								<text class="icon"></text><text>编辑</text>
							</view>
							<view class="do_item">
								<text class="icon"></text><text>收起</text>
							</view>
						</view>
				   </view>
				   
				   
		  	   </view>
			   
		  </view>
		  <!-- 循环快递 -->
		  
		  <!-- 弹出填写 -->
		  
		  
		  <!-- 关联授权 -->
		  <template>
		  	<e-modal :visible.sync="showSet" @cancel="handleCancel">
		  		<form class="Set-form">
		  
		  			<view class="Set_title">
		  				EMS
		  			</view>
					<view class="Set_item">
						<view class="title">网点名称</view>
						<input class="set-input" placeholder='输入网点信息，便于区分' placeholder-class="placeholder" ></input>
					</view>
					<view class="Set_item">
						<view class="title">大客户账号</view>
						<input class="set-input" placeholder='大客户代码，联系网点提供' placeholder-class="placeholder"></input>
					</view>
					<view class="Set_item">
						<view class="title">密码</view>
						<input class="set-input" placeholder='大客户密码，联系网点提供' placeholder-class="placeholder" ></input>
					</view>
					
					<view class="doSet">
						确定
					</view>
		  
		     
		  	
		  
		  		</form>
		  	</e-modal>
		  </template>
		   <!-- 弹出填写 -->
		  
		  
		  
		  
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
		data() {
			return {
				showSet:true
			}
		},
		methods: {
			goNext(){
				uni.navigateTo({
					url: './ready_go',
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
	}
.tit{
			width: 750rpx;
			height: 60rpx;
			background: rgba(40, 130, 216, 0.1);
			font-size: 24rpx;
			color: #2882d8;
			line-height: 60rpx;
			text-align: center;
}
.tbr_box{
		width: 750rpx;
		height: 80rpx;
		background-color: #ffffff;
		font-size: 30rpx;
		color: #333333;
		font-weight: bold;
		display: flex;
		    justify-content: space-around;
			    align-items: center;
}
.tbr_item{
	padding-bottom: 8rpx;
}
.tbr_item.active{
	color: #2882d8;
	    border-bottom: 5rpx solid #2882d8;
}

.Setexp_items{
		width: 700rpx;
		margin: 20rpx auto;
}

.Setexp_item{
	width: 700rpx;
		height: auto;
		background-color: #ffffff;
		border-radius: 20rpx;
	
}
.Setexp_item_top{
	display: flex;
	    justify-content: space-between;
		    align-items: center;
			box-sizing: border-box;
			padding: 18rpx 30rpx;
}
.name_img{
	display: flex;
	align-items: center;
}
.Setexp_item_img{
		width: 56rpx;
		height: 56rpx;
		margin-right: 20rpx;
}

.name{
		font-size: 30rpx;
		font-weight: bold;
		color: #333333;
}
.Setexp_item_line{
		width: 700rpx;
		height: 1rpx;
		background-color: #e2e2e2;
}
.bottom_msg{
		width: 640rpx;
		background-color: #f5f5f5;
		margin: 0 auto;
}
.bottom_msg_item{
		width: 640rpx;
		height: 80rpx;
		font-size: 28rpx;
		color: #333333;
		display: flex;
		align-items: center;
		 justify-content: space-between;
		border-bottom: 2rpx solid #e2e2e2;
		padding: 0 70rpx;
		box-sizing: border-box;
}
.bottom_msg_item:last-child{
	border: none;
}
.Setexp_item_do{
	display: flex;
	align-items: center;
	 justify-content: space-between;
	 	font-size: 28rpx;
	 	color: #2882d8;
		height: 80rpx;
		padding: 0 130rpx;
}
.next{
	position: fixed;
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

.Set_title{
		font-size: 36rpx;
		line-height: 62rpx;
		color: #282c32;
		font-weight: bold;
		text-align: center;
		padding: 20rpx;
}
.Set_item{
	display: flex;
	align-items: center;
	 justify-content: space-between;
/* 	 	width: 600rpx; */
	 	height: 80rpx;
	 	background-color: #ffffff;
		padding: 0 40rpx;
			font-size: 28rpx;
				color: #333333;
				border-bottom: 2rpx solid  #e2e2e2;
}
.set-input{
	font-size: 28rpx;
	color: #333333;
}

.doSet{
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
		margin: 40rpx auto;
}
</style>

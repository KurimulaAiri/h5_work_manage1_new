
/**
* @Company 厦门流通宝科技有限公司
* @author jzm
* @date 2020/12/09
* @Description:帮助中心
*/
<template>
	<view>
		<!-- <button class='contact-btn' open-type="contact">
			<image class='bgimg' src='../../static/images/contact.png'></image>
		</button> -->
		
		
		<!-- 查询 -->
		<!-- <view class="wrap">
			<view class='codeWrap'>
				<input class='code' placeholder='请输入单号/收件人手机号' v-model="logistic_code"></input>
				<text class='scan' @tap="scan">&#xe6d8;</text>
			</view>
			<button class='contact-btn' open-type="contact">客服</button>
		</view> -->
		
		
		  <view>
		    <image src="../../static/images/help-bg.png" style="width: 750rpx; height: 260rpx;"></image>
		  </view>
			<view class="head">
				<view class="head_name">
					猜你想问：
				</view>
		    <view class="head_item_box">
		    	<view class="head_item" v-for="item in keywordList" @click="goDetails(item.id)">
		    	  <view>{{item.title}}</view>
		    	</view>
		    </view>
		  </view>
		  
		  <view class="question_body">
		      <view class="question_item">
		        <view class="common">
		          <view><image src="../../static/images/icon_5.png" style="width: 32rpx; height: 32rpx;vertical-align: sub;"></image></view>
		          <view style="margin-left: 20rpx; color: #000; font-size: 30rpx; font-weight: bold;">常见问题</view>
		        </view>
		      </view>
		      <view class="question_item" v-for="item in questionList"  @click="goDetails(item.id)" >
		        <view>{{item.title}}</view>
		        <view><i class="iconfont icon-arrow-right"></i></view>
		      </view>
		    </view>
		
		
		
		
		
			<!-- #ifdef MP-WEIXIN -->
		<button class="kf_btn" open-type="contact">在线咨询</button>
		<!-- #endif -->
		
		
		<!--底部菜单-->
		<!-- <view class='bottom'>
			<view class="bottom-view" >
				<view class='bottom-view-image'>
					<image src='/static/images/toolbar_icon01.png'></image>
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
		</view> -->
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
			
		},
		onLoad: function() {

		},
		data() {
			return {
			 keywordList:[
				 {
					 title:'查快递',
					 id:'4'
				 },
				 {
					title:'寄快递',
				 	id:'2'
				 },
				 {
					 title:'取消寄件',
					 id:'6'
				 },
				 {
					title:'分享物流',
				 	id:'13'
				 }
			 ],	
				 
				  questionList: [{
				       id: '1',
				       title: '什么是快递猫寄件助手？'
				     },{
				       id: '2',
				       title: '怎么寄快递？'
				     },{
				       id: '3',
				       title: '可以寄宠物吗？'
				     },{
				       id: '4',
				       title: '查快递'
				     },{
				       id: '5',
				       title: '寄件信息填写错误怎么办？'
				     },{
				       id: '6',
				       title: '下单后不寄了怎么取消？'
				     },{
				       id: '7',
				       title: '进入快递猫寄件助手下单提示“您未扫描二维码”。'
				     },{
				       id: '8',
				       title: '快递运费查询'
				     },{
				       id: '9',
				       title: '为什么寄件助手的下单页面不一样？'
				     },{
				       id: '10',
				       title: '同样的寄件信息可以重复下单吗？'
				     },{
				       id: '11',
				       title: '扫码打印怎么使用？'
				     },{
				       id: '12',
				       title: '寄件信息可以智能解析吗？'
				     },{
				       id: '13',
				       title: '怎么分享该订单的物流信息？'
				     },{
				       id: '14',
				       title: '可以查询其他平台下单的物流信息吗？'
				     },{
				       id: '15',
				       title: '如何切换快递公司下单？'
				     },{
				       id: '16',
				       title: '我是游客，之前在旅游门店买了特产，怎么复购？'
				     },{
				       id: '17',
				       title: '快递公司客服电话？'
				     },{
				       id: '18',
				       title: '下单提示“请检查云打印机状态！状态：离线”。'
				     },{
				       id: '19',
				       title: '下单提示“打印点信息不正确或未设置云打印机”。'
				     },{
				       id: '20',
				       title: '扫码下单提示“No date or error”'
				     },{
				       id: '21',
				       title: '打印时提示“云服务到期，请先续费”怎么处理？'
				     },{
				       id: '22',
				       title: '无法下单成功提示“正在打印请稍后”'
				     }],
			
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
			
			 //详情
			  goDetails(id){
			    console.log('ididid',id)
			    uni.navigateTo({
			      url: '../help/help_details?id='+id,
			    })
			  },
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
	
	.wrap {
	    width: auto;
	    margin: 0 30rpx;
	    margin-top: 40rpx;
	    font-size: 16px;
	}
	
	.codeWrap {
		    width: 80%;
		    height: 40px;
		    line-height: 40px;
		    display: flex;
		    border-radius: 6px;
		    border: 1px solid #ccc;
		    margin-bottom: 18px;
		    background: white;
	}
	
	.code {
		flex-shrink: 1;
		width: calc(100% - 8px);
		height: 40px;
		line-height: 40px;
		padding: 0 4px;
	}
	
	.scan {
		font-family: iconfont;
		flex-shrink: 0;
		width: 50px;
		height: 40px;
		line-height: 40px;
		text-align: center;
		font-size: 25px;
		color: #2882d8;
	}
	
	.search {
		width: 100%;
		height: 40px;
		line-height: 40px;
		text-align: center;
		color: white;
		background: #2882d8;
		border-radius: 6px;
		left: 0;
		position: static;
	}
	
	.banner_bottom {
		position: absolute;
		bottom: 130rpx;
		left: 0;
		width: 100%;
	}
	
	/* 帮助中心 */
	.head{
	  width: 700rpx;
	  height: 160rpx;
	  background: #fff;
	  /* border: 1px solid red; */
	 
	  border-radius: 20rpx;
	  position: relative;
	  top: -80rpx;
	  bottom: 0;
	  left: 0;
	  right: 0;
	  margin: auto;
	}
	.head_item{
	  text-align: center;
	  color:#2882d8;
	  font-size: 15px;
	}
	.head_item_box{
	display: flex;
	justify-content: space-around;
	align-items: center;
	}
	.head_name{
		    padding: 24rpx;
		    color:  #000;
		    font-size: 16px;
		    font-weight: 700;
	}
	.kf_btn{
	      position: fixed;
	      bottom: 40rpx;
	      left: 50rpx;
	      width: 650rpx;
	      height: 90rpx;
	      line-height: 90rpx;
	      text-align: center;
	      color: white;
	      font-size: 32rpx;
	      border-radius: 50rpx;
	      box-shadow: 0 8rpx 16rpx rgba(80, 168, 255, 0.5);
	      background: -webkit-linear-gradient(left, #2882d8, #50a8ff);
	}
	.question_body{
	  width: 660rpx;
	  height: auto;
	  background: #fff;
	  border-radius: 20rpx;
	  /* border: 1px solid red; */
	  position: relative;
	  top: -60rpx;
	  bottom: 0;
	  left: 0;
	  right: 0;
	  margin: auto;
	  padding: 0 20rpx 0 20rpx;
	  color: grey;
	}
	.question_item{
	  display: flex;
	  align-items: center;
	  justify-content: space-between;
	  padding: 25rpx 20rpx;
	  border-bottom: 1px solid rgb(243, 246, 250);
	  color: #666;
	  font-size: 14px;
	}
		.common{
	  display: flex;
	  align-items: center;
	  justify-content: space-around;
	}

	button::after {
	  border: none;
	}
	

</style>

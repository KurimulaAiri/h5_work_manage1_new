/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/18
* @Description:选择收件人
*/
<template>
	<view>
		<view class="wrap">
			<view class="wrapper">
				<view class='header'>
					<view class='search'>
						<input placeholder='请输入用户名/手机号' @input='doSearch' v-model="queryinfo"></input>
						<text>&#xe6d8;</text>
					</view>
				</view>
				<!-- #ifndef H5 -->
				<view style='height:50px;background-color:#eee;'></view>
				<!-- #endif -->
				<!--收件人信息列表-->
				<view v-if="receiveList.length>0">
					<view class="wrap-box" v-for="item in receiveList" :key='item' @click="selectItem(item)">
						<view class="wrap-box-t">
							<view class="wrap-box-t-l">{{item.receiver_name}}</view>
							<view class="wrap-box-t-r">{{item.receiver_phone}} <text v-if="item.receiver_tel">({{item.receiver_tel}})</text></view>
						</view>
						<view class="wrap-box-b">
							<view class="wrap-box-b-l">{{item.receiver_province}} {{item.receiver_city}}
								{{item.receiver_area}} {{item.receiver_address}} 
								<text v-if="item.receiver_company">({{item.receiver_company}})</text>
							</view>
							<view class="wrap-box-b-r" @click.stop="doDelItem(item)">
								<text class="el-icon-bianji">&#xe62e;</text>
							</view>
							<view class="wrap-box-b-r" @click.stop="doEditItem(item)">
								<text class="el-icon-bianji">&#xe609;</text>
							</view>
						</view>
					</view>
				</view>
				<!--收件人信息列表-->
				<view v-else>
					<view class='nodata'>
						<text class='nodata-icon'>&#xe684;</text>
						<view class='no-Text'>您还没有收件人，快去添加吧</view>
					</view>
				</view>
			</view>
			<view style='height:50px;background-color:#eee;'></view>
			<view class="footer-btn">
				<navigator class="Btn" url="../inputReceiver/inputReceiver">
					<button class="btn-float-r" @click="goinputReceiver()">
						新增收件人
					</button>
				</navigator>
			</view>
		</view>
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js'
	export default {
		onShow: function() {
			uni.removeStorageSync('receiveList')
			this.receiveList = []
			this.page = 1
			this.getdata = true
			this.queryinfo = ''	
			this.getReceiverList(this.page, '');
		},
		//上拉加载
		onReachBottom:function(){
		   var queryinfo = this.queryinfo;
			if(this.getdata){
			  this.getReceiverList(++this.page, queryinfo)
			}			
		},
		data() {
			return {
				receiveList: [],
				page: 1, //存储page
				getdata: true, //上拉是否继续加载，判断数据是否全部加载完
				queryinfo: '', //搜索内容				
			}
		},
		methods: {
			//新增清空已选择的收件人信息
			goinputReceiver(){
				uni.removeStorageSync("receiveInfoNow")
			},
			//获取收件人列表 type:3代表收件人
			getReceiverList(page, queryinfo) {
				uni.showLoading({
					title: '加载中',
				})
				var root = this;
				root.getdata = false;
				var openid = uni.getStorageSync('openid');
				Http.get('wxa_address', {
					type: 3,
					page: page,
					wc_openid: openid,
					queryParams: queryinfo,
					'openid': uni.getStorageSync('openid')
				}).then(
					(res) => {
						var data = res.data.data
						if (root.page == 1) {
							root.receiveList = [];
						}
						var receiverAddress = root.receiveList
						if (data.length > 0) {
							//有数据则循环格式化数据
							for (var index in data) {
								var re = {}
								re.receiver_id = data[index].id
								re.receiver_name = data[index].name
								re.receiver_phone = data[index].phone
								re.receiver_tel = data[index].other_phone
								re.receiver_province = data[index].province
								re.receiver_city = data[index].city
								re.receiver_area = data[index].area
								re.receiver_address = data[index].address
								re.receiver_company = data[index].company
								receiverAddress.push(re)
							}
							this.receiveList = receiverAddress
							uni.setStorageSync('receiveList', receiverAddress)
							if (receiverAddress.length == res.data.count) {
							  root.getdata = false
							}else{
							  root.getdata = true
							}
						}
						uni.hideLoading();
					}
				);
			},
			//条件改变时进行搜索
			doSearch(e){
				var root = this
				var query = root.queryinfo.replace(/\s+/g,'');
				uni.removeStorageSync('receiveList');
				uni.showLoading({
				  title: '加载中',
				})
				this.queryinfo = query
				this.receiveList = []
				this.page = 1
				this.getdata = true
				this.getReceiverList(1,e.detail.value);				
			},
			//选择某一项收件人
			selectItem(item){
				uni.setStorageSync('receiveInfo', item);
				console.log(999999,uni.getStorageSync('receiveInfo'))
				uni.navigateBack();				
			},
			//删除收件人信息
			doDelItem(item){
			    var root = this;
				uni.showModal({
				  title: '提示',
				  content: '您确定要删除此收件人吗？',
				  success: function (res) {
					if (res.confirm) {
					  var id = item.receiver_id;
					  var para = uni.getStorageSync('receiveList');
					  //#ifndef MP-ALIPAY
					  //开始删除
					  Http.delete('wxa_address', {
						id: id,
						'openid': uni.getStorageSync('openid')
					  }).then(
					  );
					  //#endif
					  //#ifdef MP-ALIPAY
					  Http.post('de_wxa_address', {
					  	id: id,
					  	'openid': uni.getStorageSync('openid')
					  }).then(
					  );
					  //#endif
					  //判断删除的是否刚才选择的联系人
					  let receiverInfo = wx.getStorageSync('receiveInfo')
					  if (receiverInfo.receiver_id == id) {
						//清空receiverInfo
						uni.setStorageSync('receiveInfo', {
						  receiver_address: '',
						  receiver_company: '',
						  receiver_city: '',
						  receiver_area: '',
						  receiver_id: '',
						  receiver_phone: '',
						  receiver_tel: '',
						  receiver_name: '',
						  receiver_province: '',             
						});
					  }
					  //删除本地联系人列表
					  for (var i = 0; i < para.length; i++) {
						if (para[i].receiver_id == id) {
						  para.splice(i, 1);
						  uni.setStorageSync('receiveList', para);
						  root.receiveList = para
						  break;
						}
					  }
					}
				  }
				})				
			},
			//编辑收件人信息
			doEditItem(item){
			   uni.setStorageSync('editReceiver', item);
			   uni.navigateTo({ url: '../inputReceiver/inputReceiver?add=1' })				
			},
		}
	}
</script>

<style>
	page {
		width: 100%;
		font-family: '微软雅黑';
		background-color: #eee;
	}

	.wrap {
		width: 100%;
		position: relative;
		background-color: #eee;
		padding: 16rpx 16rpx 0rpx;
		box-sizing: border-box;
	}

	.header {
		/*#ifndef H5*/
		position: fixed;
		/*#endif*/
		top: 0rpx;
		padding-top: 20rpx;
		left: 0rpx;
		height: 100rpx;
		width: 100%;
		background-color: #eee;
	}

	.search {
		background-color: white;
		position: absolute;
		height: 72rpx;
		width: calc(100% - 32rpx);
		left: 16rpx;
	}

	.search input {
		position: absolute;
		left: 4rpx;
		height: 72rpx;
		width: 85%;
		background-color: white;
		font-size: 24rpx;
		line-height: 72rpx;
		padding-left: 24rpx;
	}

	.search text {
		font-family: iconfont;
		position: absolute;
		right: 0rpx;
		width: 60rpx;
		height: 60rpx;
		color: #a4bac3;
		font-size: 25px;
		padding-right: 16rpx;
		line-height: 60rpx;
		margin-top: 15rpx;
	}

	.btnBack {
		position: fixed;
		bottom: 0;
		left: 0;
		width: 30%;
		border-radius: 0;
		color: #aaa;
		transition: background 0.1s linear;
	}

	.el-inline-block {
		display: inline-block;
	}

	.wrap-box {
		width: 100%;
		margin-bottom: 15rpx;
		background: #fff;
		border-radius: 6px;
	}

	.el-icon-bianji {
		font-family: iconfont;
		width: 100%;
		height: 96rpx;
		font-size: 25px !important;
		color: #aaa;
		line-height: 96rpx;
		text-align: center;
	}

	.wrap-box-t {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 64rpx;
		width: 100%;
	}

	.wrap-box-b {
		display: flex;
		min-height: 96rpx;
		width: 100%;
	}

	.wrap-box-t-l {
		height: 64rpx;
		line-height: 64rpx;
		font-size: 32rpx;
		padding: 0 30rpx;
		box-sizing: border-box;
		overflow: hidden;
		text-overflow: ellipsis;
		-o-text-overflow: ellipsis;
		white-space: nowrap;
		text-align: left;
	}

	.wrap-box-t-r {
		height: 64rpx;
		line-height: 64rpx;
		font-size: 35rpx;
		padding: 0 30rpx;
		box-sizing: border-box;
		overflow: hidden;
		text-overflow: ellipsis;
		-o-text-overflow: ellipsis;
		white-space: nowrap;
		text-align: left;
	}

	.wrap-box-b-l {
		width: 70%;
		font-size: 25rpx;
		padding-left: 30rpx;
		color: #666;
		box-sizing: border-box;
		padding-bottom: 10rpx;
	}

	.wrap-box-b-r {
		width: 15%;
		box-sizing: border-box;
	}

	.footer-btn {
		position: fixed;
		bottom: 0;
		left: 0;
		height: 100rpx;
		width: 100%;
	}

	.btn-float-l {
		float: left;
		width: 30%;
		border-radius: 0rpx;
		color: #aaa;
		transition: background 0.1s linear;
	}

	.btn-float-r {
		width: 100%;
		height: 100rpx;
		border-radius: 0rpx;
		background-color: #2882d8;
		color: #fff;
		transition: background 0.1s linear;
	}

	.no-Text {
		position: relative;
	}
	
	.nodata{
	  padding-top: 150rpx;
	  display: flex;
	  flex-direction: column;
	  align-items:center;
	}

	.nodata-icon {
		font-family: iconfont;
		font-size: 50px;
		color: #999;
	}
	
	.no-icon{
	  font-size: 200rpx !important;
	  color: #a5a5a5
	}
	.no-Text{
	  padding-top: 20rpx;
	  color: #ADADAD;
	  font-size: 38rpx;
	}

	.zhix {
		font-size: 65rpx;
		position: absolute;
		right: -42rpx;
		top: 54rpx;
	}
</style>

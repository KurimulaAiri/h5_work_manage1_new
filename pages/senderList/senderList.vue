/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/18
* @Description:选择寄件人
*/
<template>
	<view>
		<view class="wrap">
			<view class='header'>
				<view class='search'>
					<input placeholder='请输入用户名/手机号' @input='doSearch' v-model="queryinfo"></input>
					<text>&#xe6d8;</text>
				</view>
			</view>
			<!-- #ifndef H5 -->
			<view style='height:50px;background-color:#eee;'></view>
			<!-- #endif -->
			<view class='wrapper' v-if="defaultsender.length != 0 || mysenderList != 0">
				<!--默认寄件人-->
				<view v-if="defaultsender">
					<view class="wrap-box" v-for="item in defaultsender" :key='item' @click="selectItem(item)">
						<view class="wrap-box-t">
							<view class="wrap-box-t-l">{{item.sender_name}}</view>
							<view class="wrap-box-t-r">{{item.sender_phone}}<text v-if="item.sender_tel">({{item.sender_tel}})</text></view>
						</view>
						<view class="wrap-box-b">
							<view class="wrap-box-b-l">{{item.sender_province}} {{item.sender_city}} {{item.sender_area}}
								{{item.sender_address}}<text v-if="item.sender_company != ''">（{{item.sender_company}}）</text></view>
						</view>
					</view>
				</view>
				<!--默认寄件人-->
				<!-- 寄件人列表 -->
				<view v-if="senderList.length>0">
					<view class='send_title'></view>
					<view class="wrap-box" v-for="item in senderList" :key='item' @click="selectItem(item)">
						<view class="wrap-box-t">
							<view class="wrap-box-t-l">{{item.sender_name}}</view>
							<view class="wrap-box-t-r">{{item.sender_phone}}<text v-if="item.sender_tel">({{item.sender_tel}})</text></view>
						</view>
						<view class="wrap-box-b">
							<view class="wrap-box-b-l">{{item.sender_province}} {{item.sender_city}} {{item.sender_area}}
								{{item.sender_address}}<text v-if="item.sender_company">（{{item.sender_company}}）</text></view>
							<view class="wrap-box-b-r" @click.stop="doDelItem(item)">
								<text class="el-icon-bianji">&#xe62e;</text>
							</view>
							<view class="wrap-box-b-r" @click.stop="doEditItem(item)">
								<text class="el-icon-bianji">&#xe609;</text>
							</view>
						</view>
					</view>
				</view>
				<!-- 寄件人列表 -->
			</view>
			<view v-else>
				<view class='nodata'>
					<text class='nodata-icon'>&#xe684;</text>
					<view class='no-Text'>您还没有寄件人，快去添加吧</view>
				</view>
			</view>
			<view class="footer-btn">
				<navigator class="Btn" url="../inputSender/inputSender">
					<button class="btn-float-r" @click="goinputSender()">
						新增寄件人
					</button>
				</navigator>
			</view>
		</view>
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js'
	export default {
		onLoad:function(){
			this.defaultsender = getApp().globalData.defaultsender
		},
		onShow:function(){
		    uni.removeStorageSync('senderList');
			this.senderList = []
			this.page = 1
			this.getdata = true
			this.queryinfo = ''
			this.getSenderList(this.page,'');			
		},
		//上拉加载
		onReachBottom:function(){
		   var queryinfo = this.queryinfo;
			if(this.getdata){
			  this.getSenderList(++this.page, queryinfo)
			}				
		},
		data() {
			return {
			    senderList: [],
				defaultsender: [],
				page: 1,//存储page
				getdata: true,//上拉是否继续加载，判断数据是否全部加载完
				queryinfo: '',//搜索内容
			}
		},
		methods: {
			//新增清空已选择的寄件人信息
			goinputSender(){
				uni.removeStorageSync("senderInfoNow")
			},
			//获取寄件人列表 type:1代表寄件人
			getSenderList(page, queryinfo){
				uni.showLoading({
				  title: '加载中',
				})
				var root = this;
				root.getdata = false
				var queryinfo = this.queryinfo;
				var openid = uni.getStorageSync('openid');
				Http.get('wxa_address', {
				  type: 1,
				  page: page,
				  wc_openid: openid,
				  queryParams: queryinfo,
				  'openid': uni.getStorageSync('openid')
				}).then(
				  (res) => {
					var data = res.data.data
					var senderAddress = root.senderList;
					if (data.length > 0) {
					  //有数据则循环格式化数据
					  for (var index in data) {
						var re = {}
						re.sender_id = data[index].id
						re.sender_name = data[index].name
						re.sender_phone = data[index].phone
						re.sender_tel = data[index].other_phone
						re.sender_company = data[index].company
						re.sender_province = data[index].province
						re.sender_city = data[index].city
						re.sender_area = data[index].area
						re.sender_address = data[index].address
						senderAddress.push(re)
					  }
					  this.senderList = senderAddress
					  //存储寄件人信息
					  uni.setStorageSync('senderList', senderAddress)
					  if (senderAddress.length == res.data.count) {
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
			doSearch(){
				var root = this
				var query = root.queryinfo.replace(/\s+/g,'');
				uni.removeStorageSync('senderList');
				uni.showLoading({
				  title: '加载中',
				})
				this.queryinfo = query
				this.senderList = []
				this.page = 1
				this.getdata = true
				this.getSenderList(1,query);				
			},
			//选择某一项寄件人
			selectItem(item){
			   uni.setStorageSync('senderInfo', item);
			   uni.navigateBack();
			},
			//删除寄件人信息
			doDelItem(item){
			    var root = this;
				uni.showModal({
				  title: '提示',
				  content: '您确定要删除此寄件人吗？',
				  success: function (res) {
					if (res.confirm) {
					  var id = item.sender_id;
					  var para = uni.getStorageSync('senderList');
					  //#ifndef MP-ALIPAY
					  //开始删除
					  Http.delete('wxa_address', {
						id: id,
						'openid': uni.getStorageSync('openid')
					  }).then(
					  );
					  //#endif
					  //#ifdef MP-ALIPAY
					  //开始删除
					  Http.post('de_wxa_address', {
					  	id: id,
					  	'openid': uni.getStorageSync('openid')
					  }).then(
					  );
					  //#endif
					  //判断删除的是否刚才选择的联系人
					  let senderInfo = uni.getStorageSync('senderInfo')
					  if (senderInfo.sender_id == id) {
						//清空receiverInfo
						uni.setStorageSync('receiveInfo', {
							  sender_address: '',
							  sender_city: '',
							  sender_area: '',
							  sender_id: '',
							  sender_phone: '',
							  sender_tel: '',
							  sender_company: '',
							  sender_name: '',
							  sender_province: ''
						});
					  }
					  //删除本地联系人列表
					  for (var i = 0; i < para.length; i++) {
						if (para[i].sender_id == id) {
						  para.splice(i, 1);
						  uni.setStorageSync('senderList', para);
						  root.senderList = para
						  break;
						}
					  }
					}
				  }
				})				
			},
			//编辑寄件人信息
			doEditItem(item){
			   uni.setStorageSync('editSender', item);
			   uni.navigateTo({ url: '../inputSender/inputSender?add=1' })	
			},
		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		font-family: '微软雅黑';
		background-color: #eee;
	}

	.wrap {
		width: 100%;
		height: 100%;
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
		color: #3fadff;
		font-size: 25px;
		padding-right: 16rpx;
		margin-top: 15rpx;
		line-height: 60rpx;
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

	.wrapper {
		margin-bottom: 120rpx;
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
		width: 100%;
		min-height: 80rpx;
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
		padding-bottom: 10rpx;
		color: #666;
		box-sizing: border-box;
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

	.no-Text {
		position: relative;
	}

	.nodata-icon {
		font-size: 50px;
		color: #999;
	}

	.zhix {
		font-size: 65rpx;
		position: absolute;
		right: -42rpx;
		top: 54rpx;
	}

	.btn-float-r {
		width: 100%;
		height: 100rpx;
		border-radius: 0rpx;
		background-color: #2882d8;
		color: #fff;
		transition: background 0.1s linear;
	}
	
	.send_title{
	  padding: 10rpx;
	  background: url(data:image/png;base64,/9j/4QAYRXhpZgAASUkqAAgAAAAAAAAAAAAAAP/sABFEdWNreQABAAQAAABkAAD/4QMqaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLwA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/PiA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJBZG9iZSBYTVAgQ29yZSA1LjUtYzAxNCA3OS4xNTE0ODEsIDIwMTMvMDMvMTMtMTI6MDk6MTUgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIgeG1sbnM6eG1wTU09Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9tbS8iIHhtbG5zOnN0UmVmPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvc1R5cGUvUmVzb3VyY2VSZWYjIiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCBDQyAoV2luZG93cykiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6M0NGODA1QzI5OEZBMTFFNzhDOTZDMjQ1M0VDMUY4ODciIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6M0NGODA1QzM5OEZBMTFFNzhDOTZDMjQ1M0VDMUY4ODciPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDozQ0Y4MDVDMDk4RkExMUU3OEM5NkMyNDUzRUMxRjg4NyIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDozQ0Y4MDVDMTk4RkExMUU3OEM5NkMyNDUzRUMxRjg4NyIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6eG1wbWV0YT4gPD94cGFja2V0IGVuZD0iciI/Pv/uAA5BZG9iZQBkwAAAAAH/2wCEAAEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQECAgICAgICAgICAgMDAwMDAwMDAwMBAQEBAQEBAgEBAgICAQICAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA//AABEIAAMAWAMBEQACEQEDEQH/xACNAAEBAQEAAAAAAAAAAAAAAAAKCAcJAQEBAQEBAAAAAAAAAAAAAAAJBwoIBhAAAQIEAwUFCQAAAAAAAAAAFRQWABMlFwYHGBIkBSc3AgQmCQoBEQNlNlZnCBkRAAECAwUFBgQHAAAAAAAAABMSFAARIwIiAwQVMyQ1FgcBITIFBghSNBcJYmNUZCVlN//aAAwDAQACEQMRAD8AgjAwl64PPNYE6cPmny9WUJLd0IvC2vMVrI9sgAraSYh3qVHG2WQ5wyoEuzNa0Sn2TWOomXiRflNN6UbF/Uj7l7P6Y91JljiZtHZRWhtX+4uVSA93QqXNFcO3/bYl/Nn2oSyWyGFzOipp2rG247UoI4qxpNMJFYGrNTYmUwjCI9BQc6+Tl0clFByt1Tw5sh3HCFsj0lolXDGNv3IFe+qR8zI1TPqej1dJsfjK7x1J1QVQpp0iwQqE6g8oury3RusHKNdZtU4eEhr0uwaSO8Hm2+btHvIHVtU9SS0uXUx0SvrSf6c+Yi1IYba2QlJRbk4JfZrQ6BVEqdA0e+6ZC5zyZGSyWUuSJUuzsUXXKVALTJKVUUXB6i0sycj51+Qbq+GOSMvTAWEYzMuFDzEvyjQBylFbxMXvJiBw6srbZaboa+6SG85W5qlUNJKFXELR3kjS19qJlzF6jHyzqTLtIp3zCMuUEBe46Mozptvb5m9osIKVERhsoTT6dAS7c9JNijrd7JFS9dTAknhMKEX8urFLF5QVWnAPK7qHixdJkHzMmxUd/jcSnZlKdMM1KTfWld0cD59159ofpsnMmmu6aWnL5R5kpkb9rCQt3O6MnTKs/jLvNkJawcSlbyKm9w+VdxpjRp3EoazLMo9mw8hDOqxYiUqauGD9vwPpzgN9NGa1NoVSkYa3hr7xalypCCCgOMw/V4vOeKZ6sfZ8wNKV20thXWyZJnUIUtVcc0otkTCFs+Wlt6C+8sxhEpOLxem1PcVzs3gqh7378Kai3HM9xjwgkFSKHIg4/cS659zS9VcNrrhvOSsUbBNFqlIi3zGc1Sx3J7f9N0zyt7o2l6jhGW/bIVhG1Nr/ACE/E5Y126WPeGBGZ49a84OqXVLMDrj1r+rOLdYPyl9wfNp8Gv5lxHMbbbW9ttvF27X8z4/xTjZn04/zzyHgvBclwfhPy2Fwv+u/RfthR//Z) repeat-x;
	}
</style>

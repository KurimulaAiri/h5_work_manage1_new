/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/24
* @Description:实名未认证
*/
<template>
	<view>
		<view class="first-title">根据国家规定,新建包裹必须实名认证</view>
		<view class="second-title">上传二代身份证原件,请确保图片清晰、四角完整</view>
		<view class='center'>
			<view class='img-div'>
				<image :src='img_positive' @click='positive()'></image>
				<view class='img-icon' @click='positive()' v-if="img_icon1">&#xe60a;</view>
			</view>
			<view class='img-title'>拍摄人像页</view>
			<view class='img-div'>
				<image :src='img_reverse' @click='reverse()'></image>
				<view class='img-icon' @click='reverse()' v-if="img_icon2">&#xe60a;</view>
			</view>
			<view class='img-title'>拍摄国徽页</view>
		</view>
		<view class='submit' @click='doSubmit'>提交审核</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				id_name: '',
				id_number: '',
				id_validity: '',
				img_positive: 'http://b.kuaidimao.com/data/download/img/20180329160535.png',
				img_reverse: 'http://b.kuaidimao.com/data/download/img/20180329160526.png',
				img_icon1: true,
				img_icon2: true,
				front_img: '',
				back_img: '',
			}
		},
		methods: {
			//点击上传身份证--人像页
			positive() {
				var root = this;
				uni.chooseImage({
				  count: 1,
				  sizeType: ['original', 'compressed'],
				  sourceType: ['album', 'camera'],
				  success: function (res) {
					uni.showLoading({
					  title: '上传中',
					})
					var tempFilePaths = res.tempFilePaths;
					uni.uploadFile({
					  url: getApp().globalData.id_upurl,
					  filePath: tempFilePaths[0],
					  name: 'front_img',
					  header: {
						"Content-Type": "multipart/form-data",
						'accept': 'application/json',
						'Authorization': root.getToken() ? ('Bearer ' + root.getToken()) : undefined
					  },
					  formData: {
						'img_status':1,
						'openid': uni.getStorageSync('openid')
					  },
					  success: function (res) {
						console.log(res);
						var data = JSON.parse(res.data);
						console.log(data);
						if(data.success){
						  this.id_name = data.data[0]
						  this.id_number = data.data[2]
						  this.img_positive = tempFilePaths[0]
						  this.img_icon1 = true
						  this.front_img = tempFilePaths[0]
						}else{
						  uni.showModal({
							title: '提示',
							content: data.message,
						  })
						}
						uni.hideLoading();
					  },
					  fail: function (res) {
						console.log(res, 'fail');
						uni.showModal({
						  title: '提示',
						  content: '上传失败',
						})
						uni.hideLoading();
					  },
					})
				  },
				  fail:function(){

				  }
				})
			},
			//点击上传身份证--国徽页
			reverse(){
				var root = this;
				uni.chooseImage({
				  count: 1,
				  sizeType: ['original', 'compressed'],
				  sourceType: ['album', 'camera'],
				  success: function (res) {
					uni.showLoading({
					  title: '上传中',
					})
					var tempFilePaths = res.tempFilePaths;
					uni.uploadFile({
					  url: getApp().globalData.id_upurl,
					  filePath: tempFilePaths[0],
					  name: 'back_img',
					  header: {
						"Content-Type": "multipart/form-data",
						'accept': 'application/json',
						'Authorization': root.getToken() ? ('Bearer ' + root.getToken()) : undefined
					  },
					  formData: {
						'img_status':1,
						'openid': uni.getStorageSync('openid')
					  },
					  success: function (res) {
						console.log(res);
						var data=JSON.parse(res.data);
						console.log(data);
						if (data.success) {
						  this.id_validity = data.data
						  this.img_reverse = tempFilePaths[0]
						  this.img_icon2 = true
						  this.back_img = tempFilePaths[0]
						} else {
						  uni.showModal({
							title: '提示',
							content: data.message,
						  })
						}
						uni.hideLoading();
					  },
					  fail: function (res) {
						console.log(res, 'fail');
						uni.showModal({
						  title: '提示',
						  content: '上传失败',
						})
						uni.hideLoading();
					  },
					})
				  },
				  fail: function () {

				  }
				})				
			},
			//取token
			getToken() {
			    let Token = uni.getStorageSync('token');
			    return Token || undefined;
			},
			//提交审核
			doSubmit(){
			    var root=this;
				if (root.id_name == '' || root.id_number == '' || root.id_validity==''){
				  uni.showModal({
					title: '提示',
					content: '未上传身份证',
				  })
				}else{
				  Http.post('identity_refer', { 'id_name': root.id_name, 'id_number': root.id_number, 'id_validity': root.id_validity, 'openid': uni.getStorageSync('openid') }).then((res)=>{
					if(res.data.success){
					  uni.showLoading({
						title: '审核成功',
					  })
					  root.upLoadMyimg(0, root.front_img,'front_img');
					  root.upLoadMyimg(1, root.back_img,'back_img');
					}else{
					  uni.showModal({
						title: '提示',
						content: res.data.message,
					  })
					}
				  })
				}				
			},
			
			upLoadMyimg(n,myfilepath,filename){
				var root=this;
				uni.uploadFile({
				  url: getApp().globalData.id_upurl,
				  filePath: myfilepath,
				  name: filename,
				  header: {
					"Content-Type": "multipart/form-data",
					'accept': 'application/json',
					'Authorization': root.getToken() ? ('Bearer ' + root.getToken()) : undefined
				  },
				  formData: {
					'img_status': 2,
					'openid': uni.getStorageSync('openid')
				  },
				  success: function (res) {
					if(n==1){//判断是不是第二次上传
					  console.log(res);
					  var data = JSON.parse(res.data);
					  console.log(data);
					  if (data.success) {
						setTimeout(function () {
						  uni.navigateTo({
							url: '/pages/authentication-info/authentication-info?id_name=' + root.id_name + '&&id_number=' + root.id_number + '&&id_validity=' + root.id_validity,
						 })
						},1000)
					  } else {
						uni.showModal({
						  title: '提示',
						  content: data.message,
						})
					  }
					}
					uni.hideLoading();
				  },
				  fail: function (res) {
					console.log(res, 'fail');
					uni.showModal({
					  title: '提示',
					  content: '上传失败',
					})
					uni.hideLoading();
				  },
				})
			  },			
		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		background-color: white;
		box-sizing: border-box;
		padding: 20rpx;
		font-size: 30rpx;
	}

	.first-title {
		color: #e41818;
		margin: 6rpx 0;
	}

	.img-div {
		margin: 50rpx;
		margin-bottom: 40rpx;
		text-align: center;
		position: relative;
	}

	.img-div image {
		width: 500rpx;
		height: 280rpx;
	}

	.img-icon {
		font-family: iconfont;
		position: absolute;
		width: 120rpx;
		height: 120rpx;
		line-height: 120rpx;
		border-radius: 60rpx;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		background-color: #538ad0;
		color: white;
		font-size: 50rpx;
	}

	.img-title {
		text-align: center;
		color: #2483d6;
		font-size: 32rpx
	}

	.submit {
		position: fixed;
		bottom: 0;
		left: 0;
		height: 100rpx;
		width: 100%;
		background: #2882d8;
		text-align: center;
		line-height: 100rpx;
		font-size: 40rpx;
		color: white;
	}
</style>

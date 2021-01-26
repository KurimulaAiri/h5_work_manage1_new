/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/04/15
* @Description:分享收件人信息
*/
<template>
	<view>
		<view class="top">
		   <image class="top_image" src="../../static/images/tishi.png"></image>
		   <text style="color: #418DDA;">你的好友有包裹寄给你，请你填写收件信息</text>
		</view>
		<view class="wrap">
			<view class="showError" v-if="doShow">{{something}}</view>
			<view class="form">
				<view class="form-cell" :class="inputName">
					<view class="icon">&#xe627;</view>
					<input class="form-input" placeholder="姓名" v-model="receiver_name" @input="handleName" />
				</view>
				<view class="form-cell" :class="inputPhone">
					<view class="icon">&#xe65e;</view>
					<input class="form-input" placeholder="手机" v-model="receiver_phone" @input="handlePhone" />
				</view>
				<view class="form-cell" :class="inputRegion">
					<view class="icon">&#xe65d;</view>
					<view class="pickers form-input" @tap="openAddres">{{region[0] == '' ? ' ' : region[0]}} {{region[1] == '' ? region[1] : '/'+region[1]}}
						{{region[2]== '' ? region[2] : '/'+region[2]}}</view>
				</view>
				<view class="form-cell" style='padding-right:70rpx;' :class="inputAddress">
					<view class="icon">&#xe67b;</view>
					<input class="form-input" maxlength='100' placeholder="详细地址" v-model="receiver_address" @input="handleAddress" />
				</view>
			</view>
			<button class="btnsubmit" open-type="share" :disabled="choosing" @click="doSubmit()">确定</button>
			<button class="btnsubmit" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber" @click="goCheckExpress()">查快递</button>
		</view>
		<simple-address ref="simpleAddress" :pickerValueDefault="cityPickerValueDefault" @onConfirm="onAddressConfirm"
		 themeColor="#007AFF"></simple-address>
	</view>
</template>

<script>
	import simpleAddress from '../../compomets/simple-address/simple-address.nvue';
	import Http from '../../static/utils/http.js'
	export default {
		components: {
			simpleAddress
		},
		onShareAppMessage: function(res) {
			var root = this;
			root.isShare = 1
			var receiver_province = root.region[0]
			var receiver_city = root.region[1]
			var receiver_area = root.region[2]
			if (res.from === 'button') {
				// 来自页面内转发按钮
				console.log(res.target)
			}
			return {
				title: '收件人: ' + root.receiver_name,
				path: '/pages/express/express?receiver_name=' + root.receiver_name + '&receiver_mobile=' + root.receiver_phone +
					'&receiver_address=' + root.receiver_address +
					'&receiver_province= ' + receiver_province +
					'&receiver_city= ' + receiver_city +
					'&receiver_area= ' + receiver_area,
				success: function(res) {
					// 转发成功
					root.isShare = 0
				},
				fail: function(res) {
					// 转发失败
					root.isShare = 0
				}
			}
		},
		data() {
			return {
				something: '出现错误', //输入框不为空提示
				doShow: false, //输入框不为空提示显示
				region: ['请选择省', '请选择市', '请选择区'],
				receiver_name: '',
				receiver_mobile: '',
				address: '',
				inputName: false,
				inputPhone: false,
				inputRegion: false,
				inputAddress: false,
				choosing: true,
				isShare: 0, //是否处于转发状态	
				cityPickerValueDefault: [0, 0, 1],
			}
		},
		methods: {
			//收件人姓名输入框检查不为空
			handleName() {
				if (this.receiver_name == '' || this.receiver_name == null) {
					this.inputName = 'active'
				} else {
					this.inputName = ''
				}
				if(!this.checkInputData()){
					this.choosing = true
				} else{
					this.choosing = false
				}
			},
			//收件人手机号输入框检查不为空  
			handlePhone() {
				if (this.receiver_phone == '' || this.receiver_phone == null) {
					this.inputPhone = 'active'
					return;
				}
				if(!this.checkInputData()){
					this.choosing = true
				} else{
					this.choosing = false
				}
				if (RegExp(/[^0123456789-]/).exec(this.receiver_phone)) {
					this.inputPhone = 'active'
					return;
				}
				if ((this.receiver_phone).match(/^1[3|4|5|6|7|8|9][0-9]{9}$/) || (this.receiver_phone).match(/^[023456789]/)) {
					this.inputPhone = ''
					return;
				} else {
					this.inputPhone = 'active'
					return;
				}
			},
			//地址选择器
			openAddres() {
				var receiveInfoNow = uni.getStorageSync('receiveInfoNow');
				if (!(receiveInfoNow.receiver_province == null || receiveInfoNow.receiver_province == '')) {
					//根据label获取
					var index = this.$refs.simpleAddress.queryIndex([receiveInfoNow.receiver_province, receiveInfoNow.receiver_city,
						receiveInfoNow.receiver_area
					], 'label');
					this.cityPickerValueDefault = JSON.parse(JSON.stringify(index.index));
				}
				this.$refs.simpleAddress.open();
			},
			//地址选择器--确定
			onAddressConfirm(e) {
				this.region = e.labelArr
				if(!this.checkInputData()){
					this.choosing = true
				} else{
					this.choosing = false
				}
			},
			//收件人详细地址输入框检查不为空
			handleAddress() {
				if (this.receiver_address == '' || this.receiver_address == null) {
					this.inputAddress = 'active'
				} else {
					this.inputAddress = ''
				}
				if(!this.checkInputData()){
					this.choosing = true
					console.log("33")
				} else{
					this.choosing = false
				}
			},
			//检查各个输入框不为空、正则判断
			checkInputData() {
				let root = this;
				if (root.receiver_name == '' || root.receiver_name == null) {
					this.showSomething('请先输入收件人姓名');
					this.inputName = 'active'
					return false;
				} else {
					this.inputName = ''
				}
				//手机号验证
				if (root.receiver_phone == '' || root.receiver_phone == null) {
					this.showSomething('请先输入收件人电话');
					this.inputPhone = 'active'
					return false;
				}
				if (RegExp(/[^0123456789-]/).exec(root.receiver_phone)) {
					this.showSomething('电话号码只允许输入数字和‘-’');
					this.inputPhone = 'active'
					return false;
				}
				if ((root.receiver_phone).match(/^1[3|4|5|6|7|8|9][0-9]{9}$/) || (root.receiver_phone).match(/^[023456789]/)) {
					this.inputPhone = ''
				} else {
					this.showSomething('错误手机号码');
					this.inputPhone = 'active'
					return false;
				}
				if (root.region[0] == '请选择省' || root.region[1] == '请选择市' || root.region[2] == '请选择区') {
					this.showSomething('请选择省市区');
					this.inputRegion = 'active'
					return false;
				} else{
					this.inputRegion = ''
				}
				if (root.receiver_address == '' || root.receiver_address == null) {
					this.showSomething('请先输入详细地址');
					this.inputAddress = 'active'
					return false;
				} else {
					this.inputAddress = ''
				}
				return true;
			},
			//输入框不为空、正则提示框
			showSomething(str) {
				var root = this;
				root.doShow = true
				root.something = str
				setTimeout(function() {
					root.doShow = false
					root.something = str
				}, 2000)
			},
			//确认分享收件人信息
			doSubmit() {
				var root = this;
				if (!root.checkInputData()) {
					return;
				} else {
					root.isShare = 1
				}
			},
			//获取手机号授权--允许
			getPhoneNumber(e) {
			      let root = this
			      console.log('session_key:', uni.getStorageSync('session_key'))
			      console.log('iv:', e.detail.iv)
			      console.log('encryptedData:', e.detail.encryptedData)
			      var sessionID = uni.getStorageSync('session_key')
			      var encryptedDataStr = e.detail.encryptedData
			      var iv = e.detail.iv
			      if (e.detail.errMsg == 'getPhoneNumber:ok') {
			         uni.checkSession({
			            success: function () {
			               root.deciyption(sessionID, encryptedDataStr, iv);
			            },
			            fail: function () {
			               uni.login({
			                  success: res => {
			                     Http.get('wxa_openid', { js_code: res.code, app_type: 'X_HELP' }).then((res) => {
			                        if (res.data.success) {
			                           console.log('session_key',res.data.data.session_key)
			                           uni.setStorageSync('openid', res.data.data.openid);
			                           uni.setStorageSync('session_key', res.data.data.session_key);
			                           root.deciyption(res.data.data.session_key, encryptedDataStr, iv);
			                        }
			                     });
			                  }
			               })
			            }
			         })
			      }
			   },
			//获取解密手机号
			deciyption(sessionID, encryptedDataStr, iv){
			      Http.get('decryptData', { session_key: sessionID, encryptedData: encryptedDataStr,iv: iv}).then((res) => {
			         if (res.data.success) {
			            console.log('session_key', res.data.data)
			            var phoneNumber = res.data.data.phoneNumber
			            uni.showModal({
			               title: '确认本人手机号',
			               content: res.data.data.phoneNumber,
			               success(res) {
			                  if (res.confirm) {
			                     uni.navigateTo({
			                        url: '../checkExpress/checkExpress?search=1&phoneNumber=' + phoneNumber,
			                     })
			                  } else if (res.cancel) {
			                     console.log('用户点击取消')
			                  }
			               }
			            })
			         }
			      });
			},
			//跳转到查包裹--查询包裹
			goCheckExpress() {
				// uni.navigateTo({
				// 	url: '../checkExpress/checkExpress?search=' + 1
				// })
			}
		}
	}
</script>

<style>
	page {
		width: 100%;
		overflow: hidden;
		background-color: #eee;
		font-family: '微软雅黑';
	}
	
	.top{
	   width: 100%;
	   background-color: #D4E5F7; 
	   display: flex;
	   align-items: center;
	   justify-content: center;
	   padding: 20rpx 0
	}
	
	.top_image{
	   width: 40rpx;
	   height: 40rpx;
	   margin-right: 10rpx
	} 

	.wrap {
		box-sizing: border-box;
		width: 100%;
		padding: 16rpx 20rpx;
	}

	.showError {
		padding: 15rpx;
		position: absolute;
		top: 0;
		box-sizing: border-box;
		left: 50%;
		transform: translate(-50%, 0);
		z-index: 999;
		color: #fff;
		text-align: center;
		font-size: 25rpx;
		border-radius: 6px;
		background: rgba(0, 0, 0, 0.8);
	}

	.icon {
		font-family: iconfont;
		position: absolute;
		width: 50rpx;
		height: 50rpx;
		font-size: 25px;
		top: 50%;
		left: 20rpx;
		margin-top: -30rpx;
		color: #999;
	}

	.form {
		background-color: #fff;
		border-radius: 16rpx;
		padding: 20rpx;
		box-shadow: 3rpx 5rpx 8rpx rgba(0, 0, 0, 0.1);
	}

	.form-cell {
		margin: 20rpx;
		padding-left: 100rpx;
		position: relative;
		padding-bottom: 20rpx;
		padding-right: 40rpx;
		border-bottom: 1rpx solid #999;
	}

	.active {
		border-bottom: 1rpx solid red;
	}

	.form-input {
		color: #333;
		font-size: 30rpx;
	}

	.icontel {
		font-family: iconfont;
		position: absolute;
		display: block;
		right: 0;
		top: 0;
		font-size: 34rpx;
		color: #999
	}

	.form-input:focus {
		padding-left: 10rpx;
	}

	.input-address {
		border: 1rpx solid #999;
		height: 110rpx;
		width: 100%;
	}

	.address-btn {
		text-align: center;
		height: 100%;
		width: 22%;
		padding: 0;
		background: #1f8dde;
		color: #fff;
		box-sizing: border-box;
		border-top-right-radius: 12rpx;
		border-bottom-right-radius: 12rpx;
		line-height: 180rpx;
		z-index: 10
	}

	.cover {
		width: 100%;
		height: 100%;
		position: fixed;
		left: 0;
		top: 0;
		background-color: rgba(0, 0, 0, 0.3);
		opacity: 0;
		pointer-events: none;
		z-index: 10;
	}

	.cover.active {
		opacity: 1;
		pointer-events: inherit;
	}

	.paste {
		display: flex;
	}

	.iconfont {
		font-family: "iconfont" !important;
		font-size: 46rpx;
		font-style: normal;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
	}

	.addressPaste {
		font-size: 30rpx;
		text-align: center;
		line-height: 60rpx;
		float: left;
		width: 50%;
		border-right: 1px solid #999;
	}

	.addcolor {
		color: #2882d8;
	}

	.imageParse {
		color: #2882d8;
		height: 50rpx;
		line-height: 50rpx;
		font-size: 30rpx;
		padding: 6rpx 20rpx;
		margin: auto;
	}

	.margin-b {
		margin-bottom: 10px
	}

	.message {
		background-color: #fff;
		border-radius: 16rpx;
		box-shadow: 3rpx 5rpx 8rpx rgba(0, 0, 0, .1);
		font-size: 30rpx;
		margin-top: 10rpx;
	}

	.messagebox {
		display: flex;
		height: 180rpx;
	}

	.messagetitle {
		font-size: 34rpx;
		margin-bottom: 20rpx;
		color: #666
	}

	.title-2 {
		margin-top: 10rpx;
	}

	.message textarea {
		width: 80%;
		height: 180rpx;
		margin-right: -8rpx;
		color: #000;
		border: 1px solid #999;
		box-sizing: border-box;
		border-radius: 5px;
		padding: 10rpx;
	}

	.imageParse-icon {
		font-family: iconfont;
		color: #2882d8;
		display: inline-block;
		font-size: 32rpx;
		padding: 0 14rpx;
	}

	.btnsubmit {
		margin-top: 20rpx;
		background-color: #2882d8;
		color: #fff;
		transition: background 0.1s linear;
	}

	.Arrow_r {
		font-family: iconfont;
		position: absolute;
		display: block;
		right: 0;
		top: 0;
		width: 35rpx;
		font-size: 40rpx;
		color: #999;
	}
</style>

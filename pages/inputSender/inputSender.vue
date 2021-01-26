/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/18
* @Description:设置寄件人
*/
<template>
	<view>
		<view class="wrap">
			<view class="showError" v-if="doShow">{{something}}</view>
			<view class="form">
				<view class="form-cell" :class="inputName">
					<view class="icon">&#xe627;</view>
					<input class="form-input" placeholder="姓名" v-model="sender_name" @input="handleName" />
					<!-- #ifndef APP-PLUS || H5 || MP-QQ -->
					<view class="Arrow_r" @click="getAddress()">&#xe711;</view>
					<!-- #endif -->
				</view>
				<view class="form-cell" :class="inputPhone">
					<view class="icon">&#xe65e;</view>
					<input class="form-input" placeholder="手机" v-model="sender_phone" @input="handlePhone" />
					<text :class='icontel' @click='showInputTel()'>{{showinputtel?"&#xe696;":"&#xe695;"}}</text>
				</view>
				<view class="form-cell" v-if="showinputtel" :class="inputTel">
					<view class="icon"></view>
					<input class="form-input" placeholder="固话" v-model="sender_tel" @input="handleTel" />
				</view>
				<view class="form-cell" v-if="showCompony">
					<text class="icon">&#xe62b;</text>
					<input class="form-input" placeholder="公司（选填）" v-model="sender_company" :disabled="lock_co_name == 1 ? true : false" />
				</view>
				<view class="form-cell" :class="inputRegion">
					<view class="icon">&#xe65d;</view>
					<!-- <picker mode="region" :value="index" :range="region" @change="bindRegionChange">
						<view class="pickers form-input">{{region[0] == '' ? ' ' : region[0]}} {{region[1] == '' ? region[1] : '/'+region[1]}}
							{{region[2]== '' ? region[2] : '/'+region[2]}}</view>
					</picker> -->
					<view class="pickers form-input" @tap="openAddres">{{region[0] == '' ? ' ' : region[0]}} {{region[1] == '' ? region[1] : '/'+region[1]}}
						{{region[2]== '' ? region[2] : '/'+region[2]}}</view>
				</view>
				<view class="form-cell" style='padding-right:70rpx;' :class="inputAddress">
					<view class="icon">&#xe67b;</view>
					<input class="form-input" maxlength='100' placeholder="详细地址" v-model="sender_address" @input="handleAddress" />
				</view>
				<!-- <view class="cover {{choosing ? 'active': ''}}" bindtap="closeChoose"></view> -->
			</view>
			<button v-if="!choosing" class="btnsubmit" @click="doSubmit">确定</button>
		</view>
		<!-- #ifdef MP-WEIXIN -->
		<view class='voiceWrap' @touchstart="authRecord" @touchend="endStreamRecord">&#xe606;</view>
		<view class='voiceTitle'>长按语音识别</view>
		<view class='voice-example'>例：寄件助手 18030295580 福建省厦门市湖里区航空商务广场</view>
		<view class='voiceMsg' v-if="!showVoice">
		  <view class='voiceMsg-top'>
		    <view>
		      <view class='voiceIcon'>&#xe606;</view>
		      <view class='voiceMsg-top-right'>
		        <view class='voiceMsg-top-rightWrap' :style='{height:voiceindex*10+"px"}'>
		          <view class='voiceMsg-top-right-view' :style='{width:100+"%",display:voiceindex>5?"block":"none"}'></view>
		          <view class='voiceMsg-top-right-view' :style='{width:90+"%",display:voiceindex>4?"block":"none"}'></view>
		          <view class='voiceMsg-top-right-view' :style='{width:80+"%",display:voiceindex>3?"block":"none"}'></view>
		          <view class='voiceMsg-top-right-view' :style='{width:70+"%",display:voiceindex>2?"block":"none"}'></view>
		          <view class='voiceMsg-top-right-view' :style='{width:60+"%",display:voiceindex>1?"block":"none"}'></view>
		          <view class='voiceMsg-top-right-view' :style='{width:50+"%",display:voiceindex>0?"block":"none"}'></view>
		        </view>
		      </view>
		    </view>
		  </view>
		  <view class='voiceText'>识别中...</view>
		</view>
		<!-- #endif -->
		<simple-address ref="simpleAddress" :pickerValueDefault="cityPickerValueDefault" @onConfirm="onAddressConfirm" themeColor="#007AFF"></simple-address>
	</view>
</template>

<script>
	import simpleAddress from '../../compomets/simple-address/simple-address.nvue';
	import Http from '../../static/utils/http.js';
	//#ifdef MP-WEIXIN
	var plugin = requirePlugin("WechatSI")
	let manager;
	if (plugin){
	  manager = plugin.getRecordRecognitionManager()
	}
	//#endif
	export default {
		components: {
			simpleAddress
		},
		onLoad: function(option) {
			var root = this;
			//#ifdef MP-WEIXIN
			root.initVoice();
			//#endif
			if (getApp().globalData.vermode == 3) {//企业模式
				root.showCompony = true  
			}
			//获取跳转传的寄件人信息
			var senderInfoNow = uni.getStorageSync('senderInfoNow');
			if (!(senderInfoNow == '' || senderInfoNow == null)) {
				this.isEdit = true;
				this.sender_name = senderInfoNow.sender_name == null ? '' : senderInfoNow.sender_name
				this.sender_phone = senderInfoNow.sender_phone == null ? '' : senderInfoNow.sender_phone
				this.sender_tel = senderInfoNow.sender_tel == null ? '' : senderInfoNow.sender_tel
				this.sender_company = senderInfoNow.sender_company == null ? '' : senderInfoNow.sender_company
				this.sender_address = senderInfoNow.sender_address == null ? '' : senderInfoNow.sender_address
				this.lock_co_name = senderInfoNow.lock_co_name
				if (senderInfoNow.sender_tel) {
					this.showinputtel = true
				}
				if (!(senderInfoNow.sender_province == null || senderInfoNow.sender_province == '')) {
					this.region = [
						senderInfoNow.sender_province == null ? '' : senderInfoNow.sender_province,
						senderInfoNow.sender_city == null ? '' : senderInfoNow.sender_city,
						senderInfoNow.sender_area == null ? '' : senderInfoNow.sender_area
					]
				}
				if (senderInfoNow.lock_co_name == 1) {
					this.sender_company = senderInfoNow.co_name_setting == null ? '' : senderInfoNow.co_name_setting
				}
			}

			if (option.add == 1) {
				//编辑模式
				var para = uni.getStorageSync('editSender');
				uni.showLoading({
					title: '加载中',
					mask: true
				})
				this.isEdit = true
				this.region = [para.sender_province, para.sender_city, para.sender_area]
				this.sender_name = para.sender_name
				this.sender_phone = para.sender_phone
				this.sender_tel = para.sender_tel
				this.sender_company = para.sender_company
				this.sender_address = para.sender_address
				this.lock_co_name = 0
				if (para.sender_tel != '') {
					this.showinputtel = true
				} else{
					this.showinputtel = false
				}
				uni.hideLoading()
			} else {
				//新增模式
				//是否渲染详细地址 
				if (this.region == null || this.region == '' || (this.region[0] == '请选择省' && this.region[1] == '请选择市' && this.region[
						2] == '请选择区')) {
					var index = uni.getStorageSync('locationIndex');
					var locationDetail = uni.getStorageSync('locationDetail');
					var location = uni.getStorageSync('location');
					if (location.sender_province != null) {
						this.region = [location.sender_province, location.sender_city, location.sender_area]
						this.sender_address = locationDetail
					}
				}
				this.isEdit = false
			}
		},
		data() {
			return {
				something: '出现错误', //输入框不为空提示
				doShow: false, //输入框不为空提示显示
				region: ['请选择省', '请选择市', '请选择区'],
				index: 0,
				choosed: '',
				sender_name: '', //寄件人名称
				sender_phone: '', //寄件人手机
				sender_tel: '', //寄件人固话
				sender_company: '', //寄件人公司
				sender_address: '', //寄件人地址	
				inputName: '', //寄件人姓名输入框样式
				inputPhone: '', //寄件人手机号输入框样式
				inputTel: '', //寄件人固话输入框样式
				inputRegion: '', //寄件人地址输入框样式
				inputAddress: '', //寄件人详细地址输入框样式
				choosing: false,
				showinputtel: false, //是否显示固话输入框
				showCompony: false, //是否显示分公司输入框
				lock_co_name: 0,
				icontel: 'icontel',
				isEdit: false, //是否进行编辑
				cityPickerValueDefault: [0, 0, 1],
			    showVoice:true,
				voiceindex:0,
				voicemethod:'',
				touchVoice:0,//是否正在触摸语音识别
			}
		},
		methods: {
			//地址选择器
			openAddres() {
				var senderInfoNow = uni.getStorageSync('senderInfoNow');
				if (!(senderInfoNow.sender_province == null || senderInfoNow.sender_province == '')){
					//根据label获取
					var index = this.$refs.simpleAddress.queryIndex([senderInfoNow.sender_province, senderInfoNow.sender_city, senderInfoNow.sender_area], 'label');
					this.cityPickerValueDefault = JSON.parse(JSON.stringify(index.index));
				}
				this.$refs.simpleAddress.open();
			},
			//地址选择器--确定
			onAddressConfirm(e){
				this.region = e.labelArr
			},
			//是否显示固话输入框
			showInputTel() {
				this.showinputtel = !this.showinputtel
			},
			//地址选择器
			bindRegionChange: function(e) {
				this.region = e.target.value
				if (this.region[0] == '请选择省' || this.region[1] == '请选择市' || this.region[2] == '请选择区') {
					this.inputRegion = 'active'
				} else {
					this.inputRegion = ''
				}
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
			//检查各个输入框不为空、正则判断
			checkInputData() {
				let root = this;
				if (root.sender_name == '' || root.sender_name == null) {
					this.showSomething('请先输入寄件人姓名');
					this.inputName = 'active';
					return false;
				} else {
					this.inputName = '';
				}
				//手机号验证
				console.log('phone', root.sender_phone);
				console.log('tel', root.sender_tel);
				if ((root.sender_phone == '' || root.sender_phone == null) && (root.sender_tel == '' || root.sender_tel == null)) {
					this.showSomething('请先输入收件人手机或固话');
					this.inputPhone = 'active';
					this.inputTel = 'active';
					return false;
				}
				if(root.sender_phone != '' && root.sender_phone != null){
					if ((root.sender_phone).match(/^1[3456789]\d{9}$/) || (root.sender_phone).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {
						this.inputPhone = '';
					} else {
						this.showSomething('错误手机号码');
						this.inputPhone = 'active';
						return false;
					}
				}
				if(root.sender_tel != '' && root.sender_tel != null){
					if ((root.sender_tel).match(/^1[3456789]\d{9}$/) || (root.sender_tel).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {
						this.inputTel = '';
					} else {
						this.showSomething('错误固话');
						this.inputTel = 'active';
						return false;
					}
				}
				if (root.region[0] == '请选择省' || root.region[1] == '请选择市' || root.region[2] == '请选择区') {
					this.showSomething('请先选择省市区');
					this.inputRegion = 'active';
					return false;
				}
				if (root.sender_address == '' || root.sender_address == null) {
					this.showSomething('请先输入详细地址');
					this.inputAddress = 'active';
					return false;
				} else {
					this.inputAddress = '';
				}
				return true;
			},
			//收件人姓名输入框检查不为空  
			handleName(e) {
				//解决输入两个字，实际上值获取到一个字的bug
				setTimeout(() => { 
					this.sender_name = e.detail.value;
				}, 0)
				if (this.sender_name == '' || this.sender_name == null) {
					this.inputName = 'active';
				} else {
					this.inputName = '';
				}
			},
			//收件人手机号输入框检查不为空  
			handlePhone(e) {
				this.sender_phone = e.detail.value;
				if (this.sender_phone == '' || this.sender_phone == null) {
					this.inputPhone = 'active';
					return;
				}
				if ((this.sender_phone).match(/^1[3456789]\d{9}$/) || (this.sender_phone).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {
					this.inputPhone = '';
					return;
				} else {
					this.inputPhone = 'active';
					return;
				}
			},
			//收件人固话输入框检查不为空 
			handleTel(e) {
				this.sender_tel = e.detail.value;
				if (this.sender_tel == '' || this.sender_tel == null) {
					this.inputTel = 'active';
					return;
				}
				if ((this.sender_tel).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/) || (this.sender_tel).match(/^1[3456789]\d{9}$/)) {
					this.inputTel = '';
					return;
				} else {
					this.inputTel = 'active';
					return;
				}
			},
			//收件人详细地址输入框检查不为空
			handleAddress(e) {
				this.sender_address = e.detail.value
				if (this.sender_address == '' || this.sender_address == null) {
					this.inputAddress = 'active'
				} else {
					this.inputAddress = ''
				}
			},
			//确认提交信息
			doSubmit() {
				var root = this;
				if (!root.checkInputData()) {
					return;
				}				
				var para = {
					sender_province: root.region[0],
					sender_city: root.region[1],
					sender_area: root.region[2],
					sender_address: root.sender_address,
					sender_name: root.sender_name,
					sender_phone: root.sender_phone,
					sender_tel: root.sender_tel?root.sender_tel:'',
					sender_company: root.sender_company?root.sender_company:'',
					choosed: root.choosed
				}
				//进行添加或编辑
				if (!root.isEdit) {
					//获取本地存储的寄件人信息
					var addObj = uni.getStorageSync('senderList');
					var flag = true;
					var openid = uni.getStorageSync('openid');
					//寄件人为空，直接新增
					if (addObj == '') {
						Http.post('wxa_address', {
							type: 1,
							wc_openid: openid,
							name: para.sender_name,
							phone: para.sender_phone,
							other_phone: para.sender_tel,
							company: para.sender_company,
							province: para.sender_province,
							city: para.sender_city,
							area: para.sender_area,
							address: para.sender_address,
							'openid': uni.getStorageSync('openid')
						}).then(
							(res) => {
								uni.showToast({
									title: '添加成功',
									mask: true
								})
								root.setSenderInfo(para)
							}
						);
					} else {
						//不为空，判断是否重复
						for (var i = 0; i < addObj.length; i++) {
							if (addObj[i].sender_name == para.sender_name &&
								addObj[i].sender_phone == para.sender_phone &&
								addObj[i].sender_tel == para.sender_tel &&
								addObj[i].sender_province == para.sender_province &&
								addObj[i].sender_city == para.sender_city &&
								addObj[i].sender_area == para.sender_area &&
								addObj[i].sender_address == para.sender_address) {
								flag = false;
								uni.showToast({
									title: '修改成功',
									mask: true
								})
								root.setSenderInfo(para)
								break;
							}
						}
						if (flag) {
							//新增寄件人
							Http.post('wxa_address', {
								type: 1,
								wc_openid: openid,
								name: para.sender_name,
								phone: para.sender_phone,
								other_phone: para.sender_tel,
								company: para.sender_company,
								province: para.sender_province,
								city: para.sender_city,
								area: para.sender_area,
								address: para.sender_address,
								'openid': wx.getStorageSync('openid')
							}).then(
								(res) => {
									uni.showToast({
										title: '添加成功',
										mask: true
									})
									root.setSenderInfo(para)
								}
							);
						}
					}
				} else {
					//#ifndef MP-ALIPAY
					//修改
					Http.put('wxa_address', {
						id: uni.getStorageSync('editSender').sender_id,
						name: root.sender_name,
						phone: root.sender_phone,
						other_phone: root.sender_tel?root.sender_tel:'',
						company: root.sender_company?root.sender_company:'',
						province: root.region[0],
						city: root.region[1],
						area: root.region[2],
						address: root.sender_address,
						'openid': uni.getStorageSync('openid')
					}).then(
						(res) => {
							if (res.statusCode == 200) {
								uni.showToast({
									title: '修改成功',
									mask: true
								})
							} else {
								uni.showToast({
									title: '修改失败',
									mask: true
								})
							}
						}
					);
					//#endif
					//#ifdef MP-ALIPAY
					Http.post('re_wxa_address', {
						id: uni.getStorageSync('editSender').sender_id,
						name: root.sender_name,
						phone: root.sender_phone,
						other_phone: para.sender_tel?para.sender_tel:'',
						company: root.sender_company?root.sender_company:'',
						province: root.region[0],
						city: root.region[1],
						area: root.region[2],
						address: root.sender_address,
						'openid': uni.getStorageSync('openid')
					}).then(
						(res) => {
							if (res.statusCode == 200) {
								uni.showToast({
									title: '修改成功',
									mask: true
								})
							} else {
								uni.showToast({
									title: '修改失败',
									mask: true
								})
							}
						}
					);
					//#endif
				}
				setTimeout(function() {
					uni.navigateBack();
				}, 1500)
			},
			//存储添加或编辑的寄件人信息
			setSenderInfo(data) {
				uni.setStorageSync('senderInfo', data);
			},
			//#ifndef APP-PLUS || H5 || MP-QQ
			//调用地址
			getAddress() {
			    var root = this;
			    uni.chooseAddress({
			      success(res) { 
					root.sender_name = res.userName
					root.sender_phone = res.telNumber
					root.sender_address = res.detailInfo
					//#ifdef MP-WEIXIN
					root.region = [res.provinceName, res.cityName, res.countyName]
					//#endif
					//#ifdef MP-ALIPAY
					root.region = [res.result.prov, res.result.city, res.result.area]
					//#endif
			      },
			      fail(err) {
			        if (err.errMsg == "chooseAddress:fail auth deny") {
			          root.addressErrorAuth(); //这边微信做过调整，必须要在按钮中触发，因此需要在弹框回调中进行调用
			        }
			      }
			    })
			},
			addressErrorAuth() {
			    //授权失败 提示授权操作
			    uni.showModal({
			      title: '提示',
			      content: '需要您授权调用通讯录权限',
			      showCancel: false,
			      success: modalSuccess => {
			        uni.openSetting({
			          success(settingData) {
			            if (settingData.authSetting['scope.address']) {
			              uni.showModal({
			                title: '提示',
			                content: '获取权限成功，再次点击通讯录即可',
			                showCancel: false
			              })
			            } else {
			              uni.showModal({
			                title: '提示',
			                content: '获取权限失败，将无法调用通讯录功能',
			                showCancel: false
			              })
			            }
			          },
			          fail(failData) {
			            console.log("failData", failData);
			          },
			          complete(finishData) {
			            console.log("finishData", finishData);
			          }
			        })
			      }
			    })
			},
			//#endif
			//#ifdef MP-WEIXIN
			initVoice(){
			    var root = this;
			    if(manager){
			      manager.onStop = (res) => {
			        console.log(res);
			        if (res.result != "") {
			          let result = res.result;
			          result = result.substr(0, result.length - 1);
			          root.parseAddr(result);
			          uni.showToast({
			            title: '识别成功',
			            icon: 'success',
			            duration: 2000
			          })
			        } else {
			          uni.showToast({
			            title: '未检测到声音',
			            icon: 'success',
			            duration: 2000
			          })
			        }
			      }
			    }
			},
			//解析
			parseAddr(para) {
			    var root = this;
			    Http.get('parse', {
			      parse: para
			    }).then(
			      (res) => {
			        //此处解析返回的都是收件人字段，不影响渲染
			        if (!(res.data.data.receiver_name == null || res.data.data.receiver_name == '')) {
					  root.sender_name = res.data.data.receiver_name
					  root.inputName = false
			        }
			        if (!(res.data.data.receiver_mobile == null || res.data.data.receiver_mobile == '')) {
					  root.handlePhone();
					  this.sender_phone = res.data.data.receiver_mobile
			        }
			        if (!(res.data.data.receiver_address == null || res.data.data.receiver_address == '')) {
					  root.address = res.data.data.receiver_address
					  root.inputAddress = false
			        }
			        if (!(res.data.data.receiver_province_name == null || res.data.data.receiver_province_name == '')) {
			          let receiver_city_name = (res.data.data.receiver_city_name == null || res.data.data.receiver_city_name == '') ? "请选择市" : res.data.data.receiver_city_name;
			          let receiver_exp_area_name = (res.data.data.receiver_exp_area_name == null || res.data.data.receiver_exp_area_name == '') ? "请选择区" : res.data.data.receiver_exp_area_name;
			          let region = [res.data.data.receiver_province_name, receiver_city_name, receiver_exp_area_name];
					  root.onAddressConfirm()
					  root.region = region
			        }
			        root.checkInputData();
			        uni.hideLoading();
			      }
			      );
			},
			//检测授权
			authRecord:function(){
			    let root = this;
				root.touchVoice = 1 //用户防止用户点击过快，导致开始录入语音事件在结束语音事件之后
			    uni.getSetting({
			      success(res) {
			        if (!res.authSetting['scope.record']) {
					  console.log('进来')
			          uni.authorize({
			            scope: 'scope.record',
			            success() {
			              if (root.touchVoice == 1) {
			                root.streamRecord();
			              }
			              console.log('成功授权')
			            },
			            fail:function(res){
			              uni.showModal({
			                title: '提示',
			                content: '录音权限未授权，是否前往设置页面进行授权',
			                success:function(res){
			                  if (res.confirm) {
			                    uni.openSetting({
			                      success: (res) => {
			                        console.log(res)
			                      }
			                    })
			                  }
			                }
			              })
			            }
			          })
			          console.log('未授权')
			        }else{
			          if (root.touchVoice==1){
			            root.streamRecord();
			          }
			        }
			      }
			    })
			},
			streamRecord:function(){
			    let root = this;
			    uni.hideToast();
			    if (manager){
			      manager.start({ duration: 60000, lang: "zh_CN" });
				  root.showVoice = false
				  root.voiceindex = 0
			      root.voicemethod=setInterval(function(){
			        var voiceindex = root.voiceindex;
			        if (voiceindex==6){
			          voiceindex=0;
			        }else{
			          voiceindex++;
			        }
					root.voiceindex = voiceindex
			      },500)
			    } else {
			      uni.showModal({
			        title: '提示',
			        content: '微信版本过低，无法使用此功能',
			        showCancel: false
			      })
			    }
			},
			endStreamRecord:function(){
			    let root = this;
				root.touchVoice = 0
			    if (manager){
			      manager.stop()
				  root.showVoice = true
			      clearInterval(root.voicemethod);
			    }
			},
			//#endif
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

	.wrap {
		box-sizing: border-box;
		width: 100%;
		padding: 16rpx 20rpx;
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
	
	.voiceWrap{
	  font-family: iconfont;	
	  height:94px;
	  width: 94px;
	  line-height: 94px;
	  border-radius: 47px;
	  background: #bbb;
	  text-align: center;
	  margin: auto;
	  margin-top: 36px;
	  margin-bottom: 10px;
	  font-size: 58px;
	  color: white;
	}
	.voiceTitle{
	  text-align: center;
	  height: 32px;
	  line-height: 32px;
	  color: #2884d7;
	  font-size: 15px;
	}
	.voice-example{
	  color: #999999;
	  width: 226px;
	  margin: auto;
	  font-size: 15px;
	  text-align: center;
	  margin-bottom: 20px;
	}
	.voiceMsg{
	  position: fixed;
	  top: 64px;
	  left: 50%;
	  transform: translate(-50%,0);
	  width: 148px;
	  height: 158px;
	  background: rgba(50, 50, 50, 0.5);
	  border-radius: 11px;
	  color: white;
	  font-size: 22px;
	  text-align: center;
	}
	.voiceMsg-top{
	  display: flex;
	  justify-content: center;
	  margin-top: 22px;
	}
	.voiceMsg-top>view{
	  display: flex;
	}
	.voiceIcon{
	  font-family: iconfont;	
	  font-size: 72px;
	  animation: voiceColor 3s infinite; 
	  color: white;
	}
	.voiceMsg-top-right{
	  position: relative;
	  width: 32px;
	  height: 78px;
	  margin-right: 9px;
	}
	.voiceMsg-top-rightWrap{
	  position: absolute;
	  width: 100%;
	  height: 60px;
	  bottom: 4px;
	  left: 0;
	}
	.voiceMsg-top-right-view{
	  margin-top: 5px;
	  height: 5px;
	  background: white;
	}
	.voiceText{
	  margin-top: 8px;
	  font-size: 19px;
	}
</style>

/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/17
* @Description:设置收件人
*/
<template>
	<view>
		<view class="wrap">
			<view class="showError" v-if="doShow">{{something}}</view>
			<view class="form">
				<view class="form-cell" :class="inputName">
					<view class="icon">&#xe627;</view>
					<input class="form-input" placeholder="姓名" v-model="receiver_name" @input="handleName" />
					<!-- #ifndef APP-PLUS || H5 || MP-QQ -->
					<view class="Arrow_r" @click="getAddress()">&#xe711;</view>
					<!-- #endif -->
				</view>
				<view class="form-cell" :class="inputPhone">
					<view class="icon">&#xe65e;</view>
					<input class="form-input" placeholder="手机" v-model="receiver_phone" @input="handlePhone" />
					<text :class="icontel" @click="showInputTel()">{{showinputtel ? '&#xe696;' : '&#xe695;'}}</text>
				</view>
				<view class="form-cell" v-if="showinputtel" :class="inputTel">
					<view class="icon"></view>
					<input class="form-input" placeholder="固话" v-model="receiver_tel" @input="handleTel" />
				</view>
				<view class="form-cell" v-if="showCompony">
					<text class="icon">&#xe62b;</text>
					<input class="form-input" placeholder="公司（选填）" v-model="receiver_company"/>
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
					<input class="form-input" maxlength='100' placeholder="详细地址" v-model="receiver_address" @input="handleAddress" />
				</view>
				<!-- <view class="cover {{choosing ? 'active': ''}}" bindtap="closeChoose"></view> -->
				<view class='paste'>
					<view :class='addPasteStyle' @click="showMessageBox()">
						地址粘贴板
						<text class='iconfont' style='font-size:28rpx'>{{showpaste?"&#xe642;":"&#xe612;"}}</text>
					</view>
					<view class="imageParse" @click="imageParse()">
						<view class='imageParse-icon'>&#xe65a;</view>图片解析
					</view>
				</view>
				<view class="message margin-b" v-if="showpaste">
					<view class='messagebox'>
						<textarea cursor-spacing="90" maxlength="250" placeholder="例： 递小宝 18030295581 福建省厦门市湖里区航空商务广场5号楼305" v-model="parse"></textarea>
						<view class="address-btn" @click="doSmartWrite">智能填写</view>
					</view>
				</view>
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
		<!-- #ifdef MP-ALIPAY -->
		<image-cropper :src="tempFilePath" @confirm="confirm" @cancel="cancel"></image-cropper>
		<!-- #endif -->
		
		<!-- #ifdef MP-WEIXIN || H5 -->
		<image class="image" :src="url"></image>
		<kps-image-cutter @ok="onok" @cancel="oncancle" :url="url" :fixed="false" :blob="false" :maxWidth="500" :maxHeight="500"></kps-image-cutter>
		<!-- #endif -->
	</view>
</template>

<script>
	import simpleAddress from '../../compomets/simple-address/simple-address.nvue';
	import ImageCropper from '../../compomets/ling-imgcropper/ling-imgcropper.vue';
	import kpsImageCutter from "../../compomets/ksp-image-cutter/ksp-image-cutter.vue";
	
	import Http from '../../static/utils/http.js';
	// #ifdef MP-WEIXIN
	var plugin = requirePlugin("WechatSI")
	let manager;
	if (plugin){
	  manager = plugin.getRecordRecognitionManager()
	}
	//#endif
	export default {
		components: {
			simpleAddress,
			ImageCropper,
			kpsImageCutter
		},
		onShow:function(){
			//#ifdef MP-WEIXIN
			this.initVoice();
			//#endif
			uni.$on("getImageInfo", res => {
				let tempImgUrl = res.data
				if(tempImgUrl){
				    this.tempImgUrl = '';
				    this.uploadImg(tempImgUrl);
				}
			    // 清除监听
			    uni.$off('getImageInfo');
			})
		},
		onLoad: function(option) {
			console.log('lock_co_name',this.lock_co_name)
			if (getApp().globalData.vermode == 3) {
				this.showCompony = true  
			}
			var receiveInfoNow = uni.getStorageSync('receiveInfoNow');
			console.log('receiveInfoNow', receiveInfoNow);
			if (!(receiveInfoNow == '' || receiveInfoNow == null)) {
				this.isEdit = true
				this.receiver_name = receiveInfoNow.receiver_name == null ? '' : receiveInfoNow.receiver_name
				this.receiver_phone = receiveInfoNow.receiver_phone == null ? '' : receiveInfoNow.receiver_phone
				this.receiver_tel = receiveInfoNow.receiver_tel == null ? '' : receiveInfoNow.receiver_tel
				this.receiver_company = receiveInfoNow.receiver_company == null ? '' : receiveInfoNow.receiver_company
				this.receiver_address = receiveInfoNow.receiver_address == null ? '' : receiveInfoNow.receiver_address
				if (receiveInfoNow.receiver_tel) {
					this.showinputtel = true
				}
				if (!(receiveInfoNow.receiver_province == null || receiveInfoNow.receiver_province == '')) {
					this.region = [
						receiveInfoNow.receiver_province == null ? '' : receiveInfoNow.receiver_province,
						receiveInfoNow.receiver_city == null ? '' : receiveInfoNow.receiver_city,
						receiveInfoNow.receiver_area == null ? '' : receiveInfoNow.receiver_area
					]
				}
			}
			var root = this;
			if (option.add == 1) {
				// 编辑模式
				uni.showLoading({
					title: '加载中',
					mask: true
				})
				var para = uni.getStorageSync('editReceiver');
				console.log(para, 'para')
				this.isEdit = true
				this.receiver_name = para.receiver_name
				this.receiver_phone = para.receiver_phone
				this.receiver_tel = para.receiver_tel
				this.receiver_company = para.receiver_company
				this.receiver_address = para.receiver_address
				if (para.receiver_tel) {
					this.showinputtel = true
				}
				this.region = [para.receiver_province, para.receiver_city, para.receiver_area],
					uni.hideLoading()
			} else {
				this.isEdit = false
			}
		},
		data() {
			return {
				url: "",
				path: "",
				something: '出现错误', //输入框不为空提示
				doShow: false, //输入框不为空提示显示
				region: ['请选择省', '请选择市', '请选择区'],
				index: 0,
				icontel: 'icontel',
				addPasteStyle: 'addressPaste',
				parse: '',
				receiver_name: '', //收件人名称
				receiver_phone: '', //收件人手机
				receiver_tel: '', //收件人固话
				receiver_company: '', //收件人公司
				receiver_address: '', //收件人地址	
				inputName: '', //收件人姓名输入框样式
				inputPhone: '', //收件人手机号输入框样式
				inputTel: '', //收件人固话输入框样式
				inputRegion: '', //收件人地址输入框样式
				inputAddress: '', //收件人详细地址输入框样式
				isEdit: false, //是否为编辑模式
				showpaste: false, //是否显示粘贴板
				showinputtel: false, //是否显示固话输入框
				showCompony: false,//是否显示分公司输入框
				choosing: '',
				cityPickerValueDefault: [0, 0, 1],
				showVoice:true,
				voiceindex:0,
				voicemethod:'',
				touchVoice:0,//是否正在触摸语音识别
				tempImgUrl:'',
				tempFilePath: '',
				lock_co_name:uni.getStorageSync('lock_co_name') != 1 ?true :false
				
			}
		},
		methods: {
			// 地址选择器
			openAddres() {
				var receiveInfoNow = uni.getStorageSync('receiveInfoNow');
				if(!(receiveInfoNow.receiver_province == null || receiveInfoNow.receiver_province == '')){
					//根据label获取
					var index = this.$refs.simpleAddress.queryIndex([receiveInfoNow.receiver_province, receiveInfoNow.receiver_city, receiveInfoNow.receiver_area], 'label');
					this.cityPickerValueDefault = JSON.parse(JSON.stringify(index.index));
				}
				this.$refs.simpleAddress.open();
			},
			//图片剪切--确定
			confirm(e) {
				let tempImgUrl = e.detail.tempFilePath
				//#ifdef MP-WEIXIN || MP-ALIPAY
				this.uploadImg(tempImgUrl)
				//#endif
				//#ifdef H5
				this.uploadImgH5(tempImgUrl)
				//#endif
			},
			//图片剪切--取消
			cancel() {
			    console.log('canceled')
			},
			//地址选择器--确定
			onAddressConfirm(e){
				this.region = e.labelArr
			},
			//是否显示固话输入框
			showInputTel() {
				this.showinputtel = !this.showinputtel
			},
			//是否显示智能输入框
			showMessageBox() {
				let root = this
				uni.getClipboardData({
					success: function(res) {
						if(res.data != null){
							root.parse = res.data
						}
					}
				});
				root.showpaste = root.showpaste ? false : true
				if (root.showpaste) {
					root.addPasteStyle = 'addressPaste addcolor'
				} else {
					root.addPasteStyle = 'addressPaste'
				}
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
			//智能填写
			doSmartWrite() {
				var root = this;
				if (root.parse == '' || root.parse == null) {
					root.showSomething('请先输入需要解析的地址');
					return false;
				}
				setTimeout(function() {
					uni.showLoading({
						title: '解析中...',
						mask: true
					})
					root.parseAddr(root.parse);
				}, 500)
			},
			//解析收件人信息
			parseAddr(para) {
				var root = this;
				Http.get('parse', {
					parse: para
				}).then(
					(res) => {
						if (!(res.data.data.receiver_name == null || res.data.data.receiver_name == '')) {
							this.receiver_name = res.data.data.receiver_name
						}
						if (!(res.data.data.receiver_mobile == null || res.data.data.receiver_mobile == '')) {
							root.receiver_phone = res.data.data.receiver_mobile
						}
						if (!(res.data.data.receiver_address == null || res.data.data.receiver_address == '')) {
							this.receiver_address = res.data.data.receiver_address
						}
						if (!(res.data.data.receiver_province_name == null || res.data.data.receiver_province_name == '')) {
							let receiver_city_name = (res.data.data.receiver_city_name == null || res.data.data.receiver_city_name == '') ?
								"请选择市" : res.data.data.receiver_city_name;
							let receiver_exp_area_name = (res.data.data.receiver_exp_area_name == null || res.data.data.receiver_exp_area_name ==
								'') ? "请选择区" : res.data.data.receiver_exp_area_name;
							let region = [res.data.data.receiver_province_name, receiver_city_name, receiver_exp_area_name];
							root.setRegionChange(region);
						}
						uni.hideLoading();
					}
				);
			},
			//填写地址选择器
			setRegionChange(region) {
				this.region = region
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
				if (root.receiver_name == '' || root.receiver_name == null) {
					this.showSomething('请先输入收件人姓名');
					this.inputName = 'active';
					return false;
				} else {
					this.inputName = '';
				}
				//手机号验证
				console.log('phone', root.receiver_phone);
				console.log('tel', root.receiver_tel);
				if ((root.receiver_phone == '' || root.receiver_phone == null) && (root.receiver_tel == '' || root.receiver_tel == null)) {
					this.showSomething('请先输入收件人手机或固话');
					this.inputPhone = 'active';
					this.inputTel = 'active';
					return false;
				}
				// 手机正则 /^1[3456789]\d{9}$/ 固话正则 /^(\d3,4|\d{3,4}-)?\d{7,8}$/
				if(root.receiver_phone != '' && root.receiver_phone != null){			
					if ((root.receiver_phone).match(/^1[3456789]\d{9}$/) || (root.receiver_phone).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {
						this.inputPhone = '';
					} else {
						this.showSomething('错误手机号码');
						this.inputPhone = 'active';
						return false;
					}
				}
				if(root.receiver_tel != '' && root.receiver_tel != null){
					if ((root.receiver_tel).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/) || (root.receiver_tel).match(/^1[3456789]\d{9}$/)) {
						this.inputTel = '';
					}else{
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
				if (root.receiver_address == '' || root.receiver_address == null) {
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
				console.log('e.detail.value---------->', e.detail.value);
				//解决输入两个字，实际上值获取到一个字的bug
				setTimeout(() => { 
					this.receiver_name = e.detail.value;
				}, 0)
				console.log('receiver_name----------1--->', this.receiver_name);
				if (this.receiver_name == '' || this.receiver_name == null) {
					this.inputName = 'active';
				} else {
					this.inputName = '';
				}
			},
			//收件人手机号输入框检查不为空  
			handlePhone(e) {
				this.receiver_phone = e.detail.value;
				if (this.receiver_phone == '' || this.receiver_phone == null) {
					this.inputPhone = 'active';
					return;
				}
				if ((this.receiver_phone).match(/^1[3456789]\d{9}$/) || (this.receiver_phone).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {
					this.inputPhone = '';
					return;
				} else {
					this.inputPhone = 'active';
					return;
				}
			},
			// 收件人固话输入框检查不为空 
			handleTel(e) {
				this.receiver_tel = e.detail.value;
				if (this.receiver_tel == '' || this.receiver_tel == null) {
					this.inputTel = 'active';
					return;
				} 
				if ((this.receiver_tel).match(/^(\d3,4|\d{3,4}-)?\d{7,8}$/) || (this.receiver_tel).match(/^1[3456789]\d{9}$/)) {
					this.inputTel = '';
					return;
				} else {
					this.inputTel = 'active';
					return;
				}
			},
			// 收件人详细地址输入框检查不为空 
			handleAddress(e) {
				this.receiver_address = e.detail.value
				if (this.receiver_address == '' || this.receiver_address == null) {
					this.inputAddress = 'active'
				} else {
					this.inputAddress = ''
				}
			},
			// 图片解析
			imageParse(){
				let root = this;
				//#ifdef MP-ALIPAY
				uni.chooseImage({
				    count: 1, //默认9
				    sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
				    sourceType: ['album', 'camera'], //从相册选择
				    success: (res) => {
				        root.tempFilePath = res.tempFilePaths.shift();
				    }
				});	
				//#endif
				
				//#ifdef MP-WEIXIN || H5
				uni.chooseImage({
					success: (res) => {
						// 设置url的值，显示控件
						root.url = res.tempFilePaths[0];
					}
				});
				//#endif
			},
			onok(ev) {
				this.path = ev.path;
				this.url = "";
				//#ifdef MP-WEIXIN
				this.uploadImg(this.path);
				//#endif
				//#ifdef H5
				this.uploadImgH5(this.path);
				//#endif
			},
			oncancle() {
				// url设置为空，隐藏控件
				this.url = "";
			},
			//#ifdef MP-WEIXIN || MP-ALIPAY || H5
			//解析图片
			uploadImg(tempath){
			    var that = this;
			    uni.showLoading({
			      title: '解析中...',
			    });
			    uni.uploadFile({	
			      url: getApp().globalData.parse_upurl,
			      filePath: tempath,
				  //#ifdef MP-WEIXIN 
			      name: 'img',
				  //#endif
				  //#ifdef MP-ALIPAY || H5
				  name: 'img',
				  fileType:'image',
				  //#endif
			      header: {
			        "Content-Type": "multipart/form-data",
			        'accept': 'application/json',
			        'Authorization': that.getToken() ? ('Bearer ' + that.getToken()) : undefined
			      },
			      formData: {},
			      success: function (res) {
			        uni.hideLoading();
			        console.log(res.data);
			        var data = JSON.parse((res.data).replace('\ufeff', ''));
			        console.log(data);
			        var parse = '';
			        if (data.data.receiver_name != null) {
			          parse = parse + data.data.receiver_name + " ";
			        }
			        if (data.data.receiver_mobile != null) {
			          parse = parse + data.data.receiver_mobile + " ";
			        }
			        if (data.data.receiver_province_name != null) {
			          parse = parse + data.data.receiver_province_name + " ";
			        }
			        if (data.data.receiver_city_name != null) {
			          parse = parse + data.data.receiver_city_name + " ";
			        }
			        if (data.data.receiver_exp_area_name != null) {
			          parse = parse + data.data.receiver_exp_area_name + " ";
			        }
			        if (data.data.receiver_address != null) {
			          parse = parse + data.data.receiver_address + " ";
			        }
					that.parse = parse
					that.showpaste = true
					that.flag = false
			      },
			      fail: function (res) {
			        uni.hideLoading();
					console.log(res)
			      },
			    })
			},
			//#endif
			//#ifdef H5
			uploadImgH5(tempImgUrl){
				var that = this;
				uni.showLoading({
				  title: '解析中...',
				});
				uni.request({
					url: uni.getStorageSync('domain')+'/xapi/ocr_normal',
					header: {
						'Access-Control-Allow-Origin': '*',
						'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
						'accept': 'application/json',
					},
					dataType: 'json',
					data: {
						img: tempImgUrl
					},
					method: 'post',
					success: function(res) {
						uni.hideLoading();
						console.log(res.data);
						var data = res.data
						console.log(data);
						var parse = '';
						if (data.data.receiver_name != null) {
						  parse = parse + data.data.receiver_name + " ";
						}
						if (data.data.receiver_mobile != null) {
						  parse = parse + data.data.receiver_mobile + " ";
						}
						if (data.data.receiver_province_name != null) {
						  parse = parse + data.data.receiver_province_name + " ";
						}
						if (data.data.receiver_city_name != null) {
						  parse = parse + data.data.receiver_city_name + " ";
						}
						if (data.data.receiver_exp_area_name != null) {
						  parse = parse + data.data.receiver_exp_area_name + " ";
						}
						if (data.data.receiver_address != null) {
						  parse = parse + data.data.receiver_address + " ";
						}
						that.parse = parse
						that.showpaste = true
						that.flag = false
					},
					fail: function (res) {
					  uni.hideLoading();
					  console.log(res)
					},
				})
			},
			//#endif
			getToken() {
			    let Token = uni.getStorageSync('token');
			    return Token || undefined;
			},
			//确定提交信息 
			doSubmit() {
				let root = this;
				console.log('receiver_name----------2--->', root.receiver_name);
				if (!root.checkInputData()) {
					return;
				}
				var para = {
					receiver_province: root.region[0],
					receiver_city: root.region[1],
					receiver_area: root.region[2],
					receiver_address: root.receiver_address,
					receiver_name: root.receiver_name,
					receiver_phone: root.receiver_phone,
					receiver_tel: root.receiver_tel,
					receiver_company: root.receiver_company,
					choosed: root.choosed
				}
				if (!root.isEdit) {
					//获取本地存储的收件人信息
					var addObj = uni.getStorageSync('receiveList');
					var flag = true;
					var openid = uni.getStorageSync('openid');
					//收件人为空，直接新增
					if (addObj == '') {
						Http.post('wxa_address', {
							type: 3,
							wc_openid: openid,
							name: para.receiver_name,
							phone: para.receiver_phone,
							other_phone: para.receiver_tel?para.receiver_tel:'',
							company: para.receiver_company?para.receiver_company:'',
							province: para.receiver_province,
							city: para.receiver_city,
							area: para.receiver_area,
							address: para.receiver_address,
							'openid': uni.getStorageSync('openid')
						}).then((res) => {
							uni.showToast({
								title: '添加成功',
							})
							root.setReceiveInfo(para);
						});
					} else {
						//不为空，判断是否重复
						for (var i = 0; i < addObj.length; i++) {
							if (addObj[i].receiver_name == para.receiver_name &&
								addObj[i].receiver_phone == para.receiver_phone &&
								addObj[i].receiver_province == para.receiver_province &&
								addObj[i].receiver_city == para.receiver_city &&
								addObj[i].receiver_area == para.receiver_area &&
								addObj[i].receiver_address == para.receiver_address) {
								flag = false;
								uni.showToast({
									title: '添加成功',
								})
								root.setReceiveInfo(para);
								break;
							}
						}
						if (flag) {
							//新增收件人
							Http.post('wxa_address', {
								type: 3,
								wc_openid: openid,
								name: para.receiver_name,
								phone: para.receiver_phone?para.receiver_phone:'',
								other_phone: para.receiver_tel?para.receiver_tel:'',
								company: para.receiver_company,
								province: para.receiver_province,
								city: para.receiver_city,
								area: para.receiver_area,
								address: para.receiver_address,
								'openid': uni.getStorageSync('openid')
							}).then((res) => {
								uni.showToast({
									title: '添加成功',
								})
								root.setReceiveInfo(para);
							});
						}
					}
				} else {	
					// #ifndef MP-ALIPAY
					//修改
					Http.put('wxa_address', {
						id: uni.getStorageSync('editReceiver').receiver_id,
						name: root.receiver_name,
						phone: root.receiver_phone,
						other_phone: root.receiver_tel?root.receiver_tel:'',
						company: root.receiver_company?root.receiver_company:'',
						province: root.region[0],
						city: root.region[1],
						area: root.region[2],
						address: root.receiver_address,
						'openid': uni.getStorageSync('openid')
					}).then(
						(res) => {
							if (res.statusCode == 200) {
								uni.showToast({
									title: '修改成功',
								})
							}
						}
					);
					// #endif
					// #ifdef MP-ALIPAY
					//修改
					Http.post('re_wxa_address', {
						id: uni.getStorageSync('editReceiver').receiver_id,
						name: root.receiver_name,
						phone: root.receiver_phone?root.receiver_phone:'',
						other_phone: root.receiver_tel?root.receiver_tel:'',
						company: root.receiver_company,
						province: root.region[0],
						city: root.region[1],
						area: root.region[2],
						address: root.receiver_address,
						'openid': uni.getStorageSync('openid')
					}).then(
						(res) => {
							if (res.statusCode == 200) {
								uni.showToast({
									title: '修改成功',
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
			//存储添加或编辑的收件人信息
			setReceiveInfo(data) {
				uni.setStorageSync('receiveInfo', data);
			},
			//#ifndef APP-PLUS || H5 || MP-QQ
			//调用地址
			getAddress() {
			    var root = this;
			    uni.chooseAddress({
			      success(res) { 
					root.receiver_name = res.userName
					root.receiver_phone = res.telNumber
					root.receiver_address = res.detailInfo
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
			//检测授权
			authRecord:function(){
			    let root=this;
				root.touchVoice = 1 //用户防止用户点击过快，导致开始录入语音事件在结束语音事件之后
			    uni.getSetting({
			      success(res) {
			        console.log('进来')
			        if (!res.authSetting['scope.record']) {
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
			    wx.hideToast();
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
	.image {
	    width: 200px;
	    height: 200px;
	}
</style>

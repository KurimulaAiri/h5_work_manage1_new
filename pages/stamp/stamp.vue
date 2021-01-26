/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/04/10
* @Description:邮寄码
*/
<template>
	<view>
		<view class='card'>
			<view class='code'>邮寄码:<text class='code-text'>{{code}}</text></view>
		</view>
		<view class='card' style='padding-top: 0rpx; overflow: hidden;'>
			<view class='row-title' :style='senderShow ? "border-bottom: 1px solid #d3d3d3" : ""'>
				<view class='row-title-left'>
					<image src='/static/images/sender_icon.png'></image>
				</view>
				<view class='row-title-center' @click='showSender'>
					<view class='row-title-center-1' v-if="!senderAllShow">
						<view class='row-title-center-1-text' :style='senderShow ? "color: #4fae50" : "color: #ccc"'>
							{{senderShow ? "寄件人信息" : "请输入寄件人信息"}}
						</view>
						<view v-if="senderShow" class='row-title-center-1-intelligenceWrap'>
							<view class='row-title-center-1-intelligence' @click.stop='openParse' data-parseto="sender">
								<text class='iconfont icon-caozuo_niantie'></text>智能录入
							</view>
							<view class='row-title-center-1-intelligence' @click.stop='imageParse' data-parseto="sender">
								<text class='imageParse-icon'>&#xe65a;</text>图片识别
							</view>
						</view>
					</view>
					<view class='row-title-center-2' v-else-if="senderAllShow">
						<view class='row-title-center-2-1'>
							<view class='row-title-center-2-1-name'>{{sender_name}}</view>
							<view class='row-title-center-2-1-mobile'>{{sender_mobile}}</view>
						</view>
						<view class='row-title-center-2-2'>
							{{(senderRegion[0] == null) ? "" : senderRegion[0]}}
							{{(senderRegion[1] == null) ? "" : senderRegion[1]}} 
							{{(senderRegion[2] == null) ? "" : senderRegion[2]}} 
							{{sender_address}}
						</view>
					</view>
				</view>
				<view class='row-title-icon' @click.stop="goSenderList()">&#xe711;</view>
			</view>
			<view class='card-wrap' v-if="senderShow">
				<view class='row'>
					<input class='form-control' placeholder='请输入寄件人姓名' :value="sender_name" placeholder-class="input-class"
					 @input='senderNameChange'></input>
				</view>
				<view class='row'>
					<input class='form-control' placeholder='请输入11位手机号或固话' :value='sender_mobile' placeholder-class="input-class"
					 @input='senderTelephoneChange'></input>
				</view>
				<view class='row' style='padding-bottom: 28rpx;'>
					<picker class='form-control' :mode="region" :value='senderRegion' @change='senderRegionChange' custom-item=''>
						<view @tap="openAddres('sender')">
							{{(senderRegion[0] == null) ? "" : senderRegion[0]}} 
							{{(senderRegion[1] == null) ? "" : senderRegion[1]}}
							{{(senderRegion[2] == null) ? "" : senderRegion[2]}}
						</view>
					</picker>
					<i class='iconfont icon-arrow-right iconRight'></i>
				</view>
				<view class='row' style='border-bottom: none; margin-bottom: 10rpx;'>
					<input class='form-control' placeholder='请输入寄件人的详细地址' :value='sender_address' placeholder-class="input-class"
					 @input='senderAddressChange'></input>
				</view>
			</view>
		</view>
		<view class='card'>
			<view class='row-title receiver-title' :style='receiverShow ? "border-bottom: 1px solid #d3d3d3" : ""'>
				<view class='row-title-left'>
					<image src='/static/images/receiver_icon.png'></image>
				</view>
				<view class='row-title-center' @click='showReceiver'>
					<view class='row-title-center-1' v-if="!receiverAllShow">
						<view class='row-title-center-1-text' :style='receiverShow?"color: #ff2c55" : "color: #ccc"'>
							{{receiverShow ? "收件人信息" : "请输入收件人信息"}}
						</view>
						<view v-if="receiverShow" class='row-title-center-1-intelligenceWrap'>
							<view class='row-title-center-1-intelligence' @click.stop='openParse' data-parseto="receiver">
								<text class='iconfont icon-caozuo_niantie'></text>智能录入
							</view>
							<view class='row-title-center-1-intelligence' @click.stop='imageParse' data-parseto="receiver">
								<text class='imageParse-icon'>&#xe65a;</text>图片识别
							</view>
						</view>
					</view>
					<view class='row-title-center-2' v-else-if="receiverAllShow">
						<view class='row-title-center-2-1'>
							<view class='row-title-center-2-1-name'>{{receiver_name}}</view>
							<view class='row-title-center-2-1-mobile'>{{receiver_mobile}}</view>
						</view>
						<view class='row-title-center-2-2'>
							{{(receiverRegion[0] == null) ? "" : receiverRegion[0]}}
							{{(receiverRegion[1] == null) ? "" : receiverRegion[1]}} 
							{{(receiverRegion[2] == null) ? "" : receiverRegion[2]}}
							{{receiver_address}}</view>
					</view>
				</view>
				<view class='row-title-icon' @click.stop="goReceiverList()">&#xe711;</view>
			</view>
			<view class='card-wrap' v-if="receiverShow">
				<view class='row'>
					<input class='form-control' placeholder='请输入收件人姓名' :value="receiver_name" placeholder-class="input-class"
					 @input='receiverNameChange'></input>
				</view>
				<view class='row'>
					<input class='form-control' placeholder='请输入11位手机号或固话' :value='receiver_mobile' placeholder-class="input-class"
					 @input='receiverTelephoneChange'></input>
				</view>
				<view class='row' style='padding-bottom: 28rpx;'>
					<picker class='form-control' :mode="region" :value='receiverRegion' @change='receiverRegionChange' custom-item=''>
						<view @tap="openAddres('receiver')">
							{{(receiverRegion[0] == null) ? " " : receiverRegion[0]}} 
							{{(receiverRegion[1] == null) ? " " : receiverRegion[1]}}
							{{(receiverRegion[2] == null) ? " " : receiverRegion[2]}}
						</view>
					</picker>
					<i class='iconfont icon-arrow-right iconRight'></i>
				</view>
				<view class='row' style='border-bottom: none; margin-bottom: 10rpx;'>
					<input class='form-control' placeholder='请输入收件人的详细地址' :value='receiver_address' placeholder-class="input-class"
					 @input='receiverAddressChange'></input>
				</view>
			</view>
		</view>
		<view class='card'>
			<view class='newrow'>
				<view class='newrow-icon'>
					<text class='iconfont'>&#xe611;</text>
				</view>
				<view class='newrow-info'>
					<view class='newlabel'>物品类型</view>
					<view class="newinput">
						<view class='else-input' @click="showModalgoods">{{goodsType == 5 ? othergoodsType : goodsTypeList[goodsType].value}}</view>
					</view>
				</view>
			</view>
			<view class='newrow'>
				<view class='newrow-icon'>
					<text class='iconfont'>&#xe602;</text>
				</view>
				<view class='newrow-info'>
					<view class='newrow-info-left'>
						<view class='newlabel'>物品重量</view>
						<input class='newinput' :value='eps_weight' @input='weightChange' placeholder-class="input-class"></input>
					</view>
					<view class='newrow-info-right'>
						<view class='newrow-icon'>
							<text class='iconfont'></text>
						</view>
						<view class='newrow-info-right-text'>
							<view class='newlabel'>保价金额</view>
							<input class='newinput' :value='insured_value' @input='insuredChange' placeholder-class="input-class"></input>
						</view>
					</view>
				</view>
			</view>
			<view class='newrow'>
				<view class='newrow-icon'>
					<text class='iconfont'>&#xe626;</text>
				</view>
				<view class='newrow-info' style='border-bottom: 0px solid;'>
					<view class='newlabel'>寄件留言</view>
					<input class='newinput' :value='eps_remark' @input='messageChange' placeholder-class="input-class" style='text-align: left;'></input>
				</view>
			</view>
		</view>
		<view class='card' style='margin-bottom: 10rpx;'>
			<view class='row-title' style='border-bottom: 1px solid #d3d3d3;'>
				<view class='row-title-left' style='margin-left: 10px;'>
					<text class='iconfont'>&#xe626;</text>
				</view>
				<view class='row-title-center' style='color: #333;'>给小哥留言</view>
				<switch :checked="receiverBatchCheck" @change="switchReceiverChange" style='float: right; margin-top: -4px; margin-right: 30rpx;'
				 class='wx-switch-input'></switch>
			</view>
			<view class='newrow' style='padding: 24rpx 30rpx 10rpx 34rpx;' v-if="receiverBatchCheck">
				<view class='newlabel'>留言</view>
				<input class='newinput' :value='courier_message' @input='courierMessageChange' placeholder-class="input-class"
				 style='text-align:left'></input>
			</view>
		</view>
		<!-- 物品类型弹出框 -->
		<view class="commodity_screen" @click.stop="hideModalStatus()" v-if="showModalStatus"></view>
		<view class="commodity_attr_box" v-if="showModalStatus">
			<view class='show_top'>
				<view class='show_top_cancel' @click.stop='hideModalStatus()'>取消</view>
				<view class='show_top_confirm' @click.stop='confirmModalStatus()'>确定</view>
			</view>
			<view class="show_box">
				<block v-for="(item, index) in goodsTypeList" :key='index'>
					<text @click.stop='selectGoodsType(index)' :class='item.checked'>{{item.value}}</text>
				</block>
				<view class="otherSomethingType" v-if="chooseIndex == 5">
					<input class='otherSomething' placeholder='您想要寄什么' :value="othergoodsType == '其他' ? '' : othergoodsType"
					@input="changeOthergoodsType"></input>
					<view class="otherSomethingButton" @click.stop='confirmOtherGood'>确定</view>
				</view>
			</view>
		</view>
		<!-- <view style='height: 220rpx;'></view> -->
		<view class='parsebg' v-if="openparse" @tap='closeParse'></view>
		<view class='parse' v-if="openparse">
			<view class='parse-title'>智能识别地址</view>
			<textarea class='parse-text' :value='parseText' placeholder='输入或粘贴地址文本，可自动识别寄件信息' @input='parseChange' fixed='true'></textarea>
			<view class='parse-bottom'>
				<view class='parse-button' @tap='parse' data-sign='sender' v-if="senderShow">识别为寄件人</view>
				<view class='parse-button' @tap='parse' data-sign='receiver' v-if="receiverShow">识别为收件人</view>
			</view>
		</view>
		<view class='valid' v-if="!valid"></view>
		<view class='bottom'>
			<view class='bottom-operate'>
				<view class='goHome' @click='goStoreInfo()'>
					<view class='home-icon'>&#xe613;</view>
					<view class='home-title'>首页</view>
				</view>
				<button class="newsubmit" @click="submit()" :style='protocol ? "background: 2882d8" : "background: #999"'>
					提交
				</button>
			</view>
		</view>
		
		<image class="image" :src="url" style="height: 0rpx;"></image>
		<kps-image-cutter @ok="onok" @cancel="oncancle" :url="url" :fixed="false" :blob="false" :maxWidth="500" :maxHeight="500"></kps-image-cutter>
		<simple-address ref="simpleAddress" :pickerValueDefault="cityPickerValueDefault" @onConfirm="onAddressConfirm" @onCancel="onAddressCancel" themeColor="#007AFF"></simple-address>
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	import kpsImageCutter from "../../compomets/ksp-image-cutter/ksp-image-cutter.vue";
	import simpleAddress from '../../compomets/simple-address/simple-address.nvue';
	export default {
		components: {
			kpsImageCutter,
			simpleAddress
		},
		onLoad: function(options) {
			var root = this;
			uni.showLoading({
				title: '加载中',
			})
			if (options.q) {
				var url = decodeURIComponent(options.q);
				var query = url.split('?')[1];
				if (query) {
					var queryArr = query.split('&');
					var queryInfo = {};
					for (let i = 0; i < queryArr.length; i++) {
						queryInfo[queryArr[i].split('=')[0]] = queryArr[i].split('=')[1];
						if (queryArr[i].split('=')[0] != 'sign') {
							uni.setStorageSync(queryArr[i].split('=')[0], queryArr[i].split('=')[1]);
						}
					}
					if (queryInfo['sign']) {
						uni.setStorageSync('scene', queryInfo['sign']); //扫码进来的参数
					}
				}
			}
			// 测试字段结束
			let edit = uni.getStorageSync('edit');
			if (edit) {
				this.edit = 1
			}
			this.getDomainSync();
		},
		onShow: function() {
			var root = this;
			if (uni.getStorageSync('code')) {
				root.code = uni.getStorageSync('code')
			}
			let receiverInfo = uni.getStorageSync('receiveInfo');
			let senderInfo = uni.getStorageSync('senderInfo');
			if (receiverInfo) {
				console.log('------------', receiverInfo)
				root.receiver_name = receiverInfo.receiver_name ? receiverInfo.receiver_name : '',
					root.receiver_mobile = receiverInfo.receiver_phone ? receiverInfo.receiver_phone : '',
					root.receiverRegion[0] = receiverInfo.receiver_province ? receiverInfo.receiver_province : '',
					root.receiverRegion[1] = receiverInfo.receiver_city ? receiverInfo.receiver_city : '',
					root.receiverRegion[2] = receiverInfo.receiver_area ? receiverInfo.receiver_area : '',
					root.receiver_address = receiverInfo.receiver_address ? receiverInfo.receiver_address : '',
					root.receiver_company = receiverInfo.receiver_company ? receiverInfo.receiver_company : '';
				let index = root.getIndex(receiverInfo.receiver_province, receiverInfo.receiver_city, receiverInfo.receiver_area);
				root.receiverAddrIndex = index; //默认省市区下标值回填
				if (!root.receiverShow) {
					root.receiverAllShow = true
				}
				uni.removeStorageSync('receiveInfo');
			}
			if (senderInfo) {
				root.sender_name = senderInfo.sender_name ? senderInfo.sender_name : '',
					root.sender_mobile = senderInfo.sender_phone ? senderInfo.sender_phone : '',
					root.sender_address = senderInfo.sender_address ? senderInfo.sender_address : '',
					root.sender_company = senderInfo.sender_company ? senderInfo.sender_company : '',
					root.senderRegion[0] = senderInfo.sender_province ? senderInfo.sender_province : '',
					root.senderRegion[1] = senderInfo.sender_city ? senderInfo.sender_city : '',
					root.senderRegion[2] = senderInfo.sender_area ? senderInfo.sender_area : '';
				let index = root.getIndex(senderInfo.sender_province, senderInfo.sender_city, senderInfo.sender_area);
				root.senderAddrIndex = index; //默认省市区下标值回填
				if (!root.senderShow) {
					root.senderAllShow = true
				}
				uni.removeStorageSync('senderInfo');
			}
			let edit = uni.getStorageSync('edit');
			if (edit) {
				root.editInfo();
				uni.removeStorageSync('edit');
			}
			root.handleImg();
		},
		data() {
			return {
				parseto: '', //收/寄
				url: '',
				path: '',
				receiverBatchCheck: false,
				sender_address: '',
				senderRegion: ['广东省', '广州市', '海珠区'],
				sender_mobile: '',
				sender_name: '',
				receiver_name: '',
				receiver_mobile: '',
				receiverRegion: ['北京市', '北京市', '东城区'],
				receiver_address: '',
				goodsType: 0,
				chooseIndex: 0,
				goodsTypeList: [{
							value: '衣物',
							checked: ''
						},
						{
							value: '日用品',
							checked: ''
						},
						{
							value: '数码产品',
							checked: ''
						},
						{
							value: '食品',
							checked: ''
						},
						{
							value: '文件',
							checked: ''
						},
						{
							value: '其他',
							checked: ''
						}],
				othergoodsType: '其他', //选择’其他‘物品类型时候，物品类型的值，最终提交值
				othergoodsType1: '其他', //选择’其他‘物品类型时候的备用
				animationData: '',
				showModalStatus: false,
				courier_message: '',
				eps_remark: '',
				eps_weight: 0,
				insured_value: 0,
				status: 1, //邮票编码状态
				valid: true, //是否二维码有效
				edit: 0, //是否为编辑模式
				code: '', //邮寄码
				openparse: false,
				parseText: '',
				senderShow: false,
				senderAllShow: false,
				receiverShow: false,
				receiverAllShow: false,
				protocol: true,
				tempImgUrl: '',
				receiverAddrIndex: [0, 0, 0], //默认收件人省市区下标值
				senderAddrIndex: [0, 0, 0], //默认寄件人省市区下标值
				cityPickerValueDefault: [0, 0, 0], //地址
				str: '', //收/寄
			}
		},
		methods: {
			// 地址选择器
			openAddres(str) {
				this.str = str;
				if(this.str == 'receiver'){
					console.log('-------receiver------');
					this.cityPickerValueDefault = this.receiverAddrIndex;
				}else{
					console.log('--------sender-------');
					this.cityPickerValueDefault = this.senderAddrIndex;
				}
				this.$refs.simpleAddress.open();
			},
			//地址选择器--确定
			onAddressConfirm(e){
				console.log('e', e);
				console.log('str', this.str);
				if(this.str == 'receiver'){
					this.receiverAddrIndex = e.value;
					this.receiverRegion = e.labelArr;
				}else{
					this.senderAddrIndex = e.value;
					this.senderRegion = e.labelArr;
					
				}
			},
			//地址选择器--取消
			onAddressCancel(){
				console.log('取消', this.str);
				if(this.str == 'receiver'){
					console.log('-------receiver------');
					this.cityPickerValueDefault = this.receiverAddrIndex;
					this.$refs.simpleAddress.init(); //初始化插件
				}else{
					console.log('--------sender-------');
					this.cityPickerValueDefault = this.senderAddrIndex;
					this.$refs.simpleAddress.init();
				}
			},
			//跳转到选择寄件人
			goSenderList() {
				uni.navigateTo({
					url: '../senderList/senderList'
				})
			},
			//跳转到选择收件人
			goReceiverList() {
				uni.navigateTo({
					url: '../receiverList/receiverList'
				})
			},
			getDomainSync() {
				const domainInterval = setInterval(() => {
					if (uni.getStorageSync('domain')) {
						clearInterval(domainInterval);
						this.start();
					}
				}, 200)
			},

			start() {
				let root = this;
				var openid = uni.getStorageSync('openid');
				if (openid == '' || openid == null) {
					uni.login({
						success: function(res) {
							Http.get('wxa_openid', {
								js_code: res.code,
								app_type: 'X_HELP'
							}).then((res) => {
								if (res.data.success) {
									uni.setStorageSync('openid', res.data.data.openid);
									root.getStampState();
								} else {
									uni.hideLoading();
									uni.showModal({
										title: '提示',
										content: res.data.message,
									})
								}
							});
						},
						fail: function() {
							uni.hideLoading();
						}
					})
				} else {
					root.getStampState();
				}
			},
			//获取该邮票编码的信息，查看返回状态，是否被使用过
			getStampState: function() {
				var root = this;
				Http.get('checkstamp', {
					'openid': uni.getStorageSync('openid'),
					'order_code': uni.getStorageSync('code')
				}).then((res) => {
					if (res.data.success) {
						this.status = res.data.data.status
						if (res.data.data.status == 3 && root.edit != 1) {
							uni.hideLoading();
							uni.redirectTo({
								url: './stamp-complete/stamp-complete'
							})
						} else if (res.data.data.status == 4) {
							root.goExpInformation();
						} else {
							//状态为1,2
							uni.hideLoading();
							//渲染默认寄件人地址
							const getlocation = setInterval(function() {
								root.setLocation(getlocation);
							}, 500)
							setTimeout(() => {
								clearInterval(getlocation);
							}, 15000)
						}
					} else {
						uni.hideLoading();
						this.valid = false
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				})
			},
			//渲染定位获取的位置
			setLocation(getlocation) {
				var location = uni.getStorageSync('location');
				if (location) {
					clearInterval(getlocation);
					this.senderRegion = [location.sender_province_name, location.sender_city_name, location.sender_exp_area_name]
				}
			},
			//跳到查询包裹页面
			goExpInformation() {
				var root = this;
				Http.get('customer_stamp_order', {
					'openid': uni.getStorageSync('openid'),
					'order_code': uni.getStorageSync('code'),
					'status': root.data.status
				}).then((res) => {
					if (res.data.success) {
						var data = res.data.data;
						uni.hideLoading();
						uni.redirectTo({
							url: '../checkExpress/searchExpress-info/searchExpress-info?logistic_code=' + data.logistic_code +
								'&&status=' + data.status +
								'&&eps_name=' + data.eps_name +
								'&&sender_city_name= ' + data.sender_city_name +
								'&&sender_name=' + data.sender_name +
								'&&sender_mobile=' + data.sender_mobile +
								'&&sender_province_name=' + data.sender_province_name +
								'&&sender_exp_area_name=' + data.sender_exp_area_name +
								'&&receiver_city_name= ' + data.receiver_city_name +
								'&&receiver_name=' + data.receiver_name +
								'&&receiver_mobile=' + data.receiver_mobile +
								'&&receiver_province_name=' + data.receiver_province_name +
								'&&receiver_exp_area_name=' + data.receiver_exp_area_name +
								'&&logistic_status=' + root.data.status +
								'&&eps_pay_type=' + data.eps_pay_type +
								'&&eps_shipper_code=' + data.eps_shipper_code
						})
					} else {
						uni.hideLoading();
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				})
			},
			//编辑寄件信息
			editInfo() {
				var root = this;
				Http.get('customer_stamp_order', {
					'openid': uni.getStorageSync('openid'),
					'order_code': uni.getStorageSync('code'),
					'status': 3
				}).then((res) => {
					if (res.data.success) {
						let edit = res.data.data;
						root.receiver_name = edit.receiver_name ? edit.receiver_name : '',
							root.receiver_mobile = edit.receiver_mobile ? edit.receiver_mobile : '',
							root.receiverRegion[0] = edit.receiver_province_name ? edit.receiver_province_name : '',
							root.receiverRegion[1] = edit.receiver_city_name ? edit.receiver_city_name : '',
							root.receiverRegion[2] = edit.receiver_exp_area_name ? edit.receiver_exp_area_name : '',
							root.receiver_address = edit.receiver_address ? edit.receiver_address : '',
							root.receiver_company = edit.receiver_company ? edit.receiver_company : '',
							root.sender_address = edit.sender_address ? edit.sender_address : '',
							root.senderRegion[0] = edit.sender_province_name ? edit.sender_province_name : '',
							root.senderRegion[1] = edit.sender_city_name ? edit.sender_city_name : '',
							root.senderRegion[2] = edit.sender_exp_area_name ? edit.sender_exp_area_name : '',
							root.sender_mobile = edit.sender_mobile ? edit.sender_mobile : '',
							root.sender_name = edit.sender_name ? edit.sender_name : '',
							root.sender_company = edit.sender_company ? edit.sender_company : '',
							root.courier_message = edit.courier_message ? edit.courier_message : '',
							root.eps_remark = edit.eps_remark ? edit.eps_remark : '',
							root.eps_weight = edit.eps_weight ? edit.eps_weight : 0,
							root.insured_value = edit.insured_value ? edit.insured_value : 0,
							root.receiverBatchCheck = edit.courier_message ? true : false,
							root.senderAllShow = true,
							root.receiverAllShow = true;
						let index1 = root.getIndex(edit.receiver_province_name, edit.receiver_city_name, edit.receiver_exp_area_name);
						let index2 = root.getIndex(edit.sender_province_name, edit.sender_city_name, edit.sender_exp_area_name);
						root.receiverAddrIndex = index1; //省市区下标值回填
						root.senderAddrIndex = index2;
						if (root.goodsTypeList.indexOf(edit.goods_name) > -1) {
							this.goodsType = root.goodsTypeList.indexOf(edit.goods_name)
						} else {
							this.goodsType = 5
							this.othergoodsType = edit.goods_name
						}
						uni.hideLoading();
					} else {
						uni.hideLoading();
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				})
			},

			handleImg() {
				let tempImgUrl = this.tempImgUrl;
				if (tempImgUrl) {
					this.tempImgUrl = '';
					this.uploadImg(tempImgUrl);
				}
			},

			uploadImg(tempath) {
				let root = this;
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
						'Authorization': root.getToken() ? ('Bearer ' + root.getToken()) : undefined
					},
					formData: {},
					success: function(res) {
						uni.hideLoading();
						if (res.statusCode == 200 && res.data) {
							let data = JSON.parse((res.data).replace('\ufeff', ''));
							console.log(data);
							root.applyParseData({
								data
							}, root.parseto);
						}
					},
					fail: function(res) {
						uni.hideLoading();
					},
				})
			},
			getToken() { //每次请求都带上token
				let Token = uni.getStorageSync('token');
				return Token || undefined;
			},
			getIndex(province, city, area){
				let a = this.$refs.simpleAddress.getProvinceData();
				for(let i = 0; i < a.length; i++){
					if(province == a[i].label){//获取 省 下标
						let b = this.$refs.simpleAddress.getCityData(i);
						for(let j = 0; j < b.length; j++){
							if(city == b[j].label){//获取 市 下标
								let c = this.$refs.simpleAddress.getAreaData(i, j);
								for(let x = 0; x < c.length; x++){//获取 区 下标
									if(area == c[x].label){
										return [i, j, x];
									}
								}
							}
						}
					}
				}
			},
			//渲染返回的数据
			applyParseData(res, sign) {
				let index = this.getIndex(res.data.data.receiver_province_name, res.data.data.receiver_city_name, res.data.data.receiver_exp_area_name);
				console.log('index', index);
				if (sign == 'receiver') {
					if (!(res.data.data.receiver_name == null || res.data.data.receiver_name == '')) {
						this.receiver_name = res.data.data.receiver_name;
					}
					if (!(res.data.data.receiver_mobile == null || res.data.data.receiver_mobile == '')) {
						this.receiver_mobile = res.data.data.receiver_mobile;
					}
					if (!(res.data.data.receiver_address == null || res.data.data.receiver_address == '')) {
						this.receiver_address = res.data.data.receiver_address;
					}
					if (!(res.data.data.receiver_province_name == null || res.data.data.receiver_province_name == '')) {
						this.receiverRegion = [res.data.data.receiver_province_name, res.data.data.receiver_city_name, res.data.data.receiver_exp_area_name];					
					}
					this.receiverAddrIndex = index;
				} else if (sign == 'sender') {
					if (!(res.data.data.receiver_name == null || res.data.data.receiver_name == '')) {
						this.sender_name = res.data.data.receiver_name;
					}
					if (!(res.data.data.receiver_mobile == null || res.data.data.receiver_mobile == '')) {
						this.sender_mobile = res.data.data.receiver_mobile;
					}
					if (!(res.data.data.receiver_address == null || res.data.data.receiver_address == '')) {
						this.sender_address = res.data.data.receiver_address;
					}
					if (!(res.data.data.receiver_province_name == null || res.data.data.receiver_province_name == '')) {
						this.senderRegion = [res.data.data.receiver_province_name, res.data.data.receiver_city_name, res.data.data.receiver_exp_area_name];
					}
					this.senderAddrIndex = index;
				}
			},
			showSender() {
				var root = this;
				var senderShow = root.senderShow;
				if (senderShow) {
					root.senderShow = false
				} else {
					if (root.receiverShow) {
						root.receiverShow = false
					}
					root.senderShow = true
				}
				root.showAll();
			},
			showReceiver() {
				var root = this;
				var receiverShow = root.receiverShow;
				if (receiverShow) {
					root.receiverShow = false
				} else {
					if (root.senderShow) {
						root.senderShow = false
					}
					root.receiverShow = true
				}
				root.showAll();
			},
			//当寄件收件人信息关闭时，需要显示的格式换了
			showAll() {
				var root = this;
				if (!root.senderShow) {
					if (root.sender_name != '' || root.sender_mobile != '' || root.sender_address != '') {
						root.senderAllShow = true
					} else {
						root.senderAllShow = false
					}
				} else {
					root.senderAllShow = false
				}
				if (!root.receiverShow) {
					if (root.receiver_name != '' || root.receiver_mobile != '' || root.receiver_address != '') {
						root.receiverAllShow = true
					} else {
						root.receiverAllShow = false
					}
				} else {
					root.receiverAllShow = false
				}
			},
			//寄件人姓名输入框
			senderNameChange: function(option) {
				this.sender_name = option.detail.value
			},
			//寄件人手机号或固话输入框
			senderTelephoneChange: function(option) {
				this.sender_mobile = option.detail.value
			},
			//寄件人地址选择器
			senderRegionChange: function(option) {
				this.senderRegion = option.detail.value
			},
			//寄件人详细地址  
			senderAddressChange: function(option) {
				this.sender_address = option.detail.value
			},
			//收件人姓名输入框
			receiverNameChange: function(option) {
				this.receiver_name = option.detail.value
			},
			//寄件人手机号或固话输入框
			receiverTelephoneChange: function(option) {
				this.receiver_mobile = option.detail.value
			},
			//收件人地址选择器
			receiverRegionChange: function(option) {
				this.receiverRegion = option.detail.value
			},
			//收件人详细地址  
			receiverAddressChange: function(option) {
				this.receiver_address = option.detail.value
			},
			//物品重量输入框
			weightChange: function(option) {
				this.eps_weight = option.detail.value
			},
			//保价金额输入框
			insuredChange: function(option) {
				this.insured_value = option.detail.value
			},
			//寄件留言输入框
			messageChange: function(option) {
				this.eps_remark = option.detail.value
			},
			//给小哥留言开关
			switchReceiverChange: function() {
				var receiverBatchCheck = this.receiverBatchCheck;
				if (receiverBatchCheck) {
					this.receiverBatchCheck = false;
				} else {
					this.receiverBatchCheck = true;
				}
			},
			//留言输入框
			courierMessageChange: function(option) {
				this.courier_message = option.detail.value;
			},
			//物品类型选择弹出框
			showModalgoods: function() {
				this.chooseIndex = this.goodsType; //刚跳出物品类型框时，让当前类型获取焦点
				this.showModalStatus = true;
			},
			//物品类型选择弹出框--取消
			hideModalStatus() {
				this.showModalStatus = false;
			},
			//物品类型选择弹出框--确定
			confirmModalStatus() {
				this.goodsType = this.chooseIndex;
				this.hideModalStatus();
			},
			//选择物品类型	
			selectGoodsType(index) {
				this.setChooseGoods(index);
			},
			//渲染物品类型
			setChooseGoods(index) {
				var root = this;
				var data = this.goodsTypeList;
				var goodsType2 = [{
						value: '衣物',
						checked: ''
					},
					{
						value: '日用品',
						checked: ''
					},
					{
						value: '数码产品',
						checked: ''
					},
					{
						value: '食品',
						checked: ''
					},
					{
						value: '文件',
						checked: ''
					},
					{
						value: '其他',
						checked: ''
					}
				]
				root.goodsTypeList = goodsType2;
				for (var i in data) {
					if (index == i) {
						root.goodsTypeList[index].checked = 'checked';
						root.goodsTypeList = root.goodsTypeList;
						root.chooseIndex = index;
					}
				}
			},
			//物品类型选择‘其他’时候，输入信息的实时改变
			changeOthergoodsType: function(e) {
				var goodsType = e.detail.value;
				this.othergoodsType1 = goodsType;
			},
			//物品类型选择‘其他’时候，点击确定
			confirmOtherGood: function(a) {
				var root = this;
				if (root.othergoodsType1 == '') {
					this.othergoodsType1 = '其他';
				}
				this.othergoodsType = root.othergoodsType1;
				//状态为5代表其他类型
				this.setChooseGoods(5);
				this.goodsType = 5;
				this.hideModalStatus();
			},
			//跳转到首页
			goStoreInfo() {
				uni.showModal({
					title: '提示',
					content: '是否想要跳到首页',
					success: function(res) {
						if (res.confirm) {
							uni.redirectTo({
								url: '../storeInfo/storeInfo'
							})
						} else if (res.cancel) {
							console.log('用户点击取消')
						}
					}
				})
			},
			//提交
			submit() {
				let root = this;
				let titlemessage = "";
				if (root.senderName == "") {
					titlemessage = "寄件姓名";
				} else if (!((root.sender_mobile).match(/^1[3|4|5|6|7|8|9][0-9]{9}$/) || (root.sender_mobile).match(/^[023456789]/))) {
					titlemessage = "寄件号码";
				} else if (root.sender_address == "") {
					titlemessage = "寄件详址";
				} else if (root.senderRegion[0] == " " || root.senderRegion[1] == " " || root.senderRegion[2] == " ") {
					titlemessage = "寄件地址";
				} else if (root.receiver_name == "") {
					titlemessage = "收件姓名";
				} else if (!((root.receiver_mobile).match(/^1[3|4|5|6|7|8|9][0-9]{9}$/) || (root.receiver_mobile).match(
						/^[023456789]/))) {
					titlemessage = "收件号码";
				} else if (root.receiverRegion[0] == " " || root.receiverRegion[1] == " " || root.receiverRegion[2] == " ") {
					titlemessage = "收件地址";
				} else if (root.receiver_address == "") {
					titlemessage = "收件详址";
				} else if (!root.valid) {
					titlemessage = "二维码";
				}
				if (titlemessage != "") {
					uni.showModal({
						title: '提示',
						content: titlemessage + '错误',
					})
					setTimeout(function() {
						uni.hideLoading();
					}, 2000)
					return 0;
				} else {
					if (!root.protocol) {
						uni.showModal({
							title: '提示',
							content: '请同意协议',
						})
						return 0;
					} else {
						root.submit_confirm();
					}
				}
			},

			submit_confirm() {
				let root = this;
				let para = {
					eps_site_no: uni.getStorageSync('site'),
					order_code: uni.getStorageSync('code'),
					openid: uni.getStorageSync('openid'),
					status: root.status,
					eps_weight: root.eps_weight == '' ? 0 : root.eps_weight,
					receiver_address: root.receiver_address,
					receiver_company: root.receiver_company ? root.receiver_company : '',
					receiver_mobile: root.receiver_mobile,
					receiver_name: root.receiver_name,
					receiver_city_name: root.receiverRegion[1],
					receiver_exp_area_name: root.receiverRegion[2],
					receiver_province_name: root.receiverRegion[0],
					receiver_post_code: '000000', //邮编先不让填
					sender_address: root.sender_address,
					sender_city_name: root.senderRegion[1],
					sender_exp_area_name: root.senderRegion[2],
					sender_mobile: root.sender_mobile,
					sender_name: root.sender_name,
					sender_company: root.sender_company ? root.sender_company : '',
					sender_province_name: root.senderRegion[0],
					goods_name: root.goodsType == 5 ? root.othergoodsType : root.goodsTypeList[root.goodsType].value, //物品类型
					insured_value: root.insured_value == '' ? 0 : root.insured_value, //保价
					eps_pay_type: 1, //先给它为1，现付
					eps_remark: root.eps_remark, //留言
					courier_message: root.receiverBatchCheck ? root.courier_message : '', //给小哥的留言
				};
				Http.post('customer_stamp_order', para).then(function(res) {
					if (res.data.success) {
						if (root.status == 3) {
							uni.showLoading({
								title: '编辑成功',
								success: true
							})
						} else {
							uni.showLoading({
								title: '下单成功',
								success: true
							})
						}
						setTimeout(function() {
							root.goStampComplete();
						}, 1000)
					} else {
						uni.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
				});
			},

			goStampComplete() {
				var root = this;
				let goEdit = {
					'code': uni.getStorageSync('code'),
					'sender_name': root.sender_name,
					'sender_mobile': root.sender_mobile,
					'sender_province_name': root.senderRegion[0],
					'sender_city_name': root.senderRegion[1],
					'sender_exp_area_name': root.senderRegion[2],
					'sender_address': root.sender_address,
					'receiver_address': root.receiver_address,
					'receiver_name': root.receiver_name,
					'receiver_mobile': root.receiver_mobile,
					'receiver_province_name': root.receiverRegion[0],
					'receiver_city_name': root.receiverRegion[1],
					'receiver_exp_area_name': root.receiverRegion[2],
					'courier_message': root.receiverBatchCheck ? root.courier_message : '',
					'eps_remark': root.eps_remark,
					'eps_weight': root.eps_weight ? root.eps_weight : 0,
					'insured_value': root.insured_value ? root.insured_value : 0,
					'goods_name': root.goodsType == 5 ? root.othergoodsType : root.goodsTypeList[root.goodsType],
				}
				uni.setStorageSync('goEdit', goEdit)
				uni.redirectTo({
					url: './stamp-complete/stamp-complete'
				})
			},
			//智能录入
			openParse: function(e) {
				let root = this;
				root.parseto = e.currentTarget.dataset.parseto;
				this.openparse = true;
				uni.getClipboardData({
					success: function(res) {
						root.parseText = res.data
					}
				})
			},
			closeParse: function() {
				this.openparse = false
			},
			//图片识别
			imageParse: function(e) {
				var root = this;
				root.parseto = e.currentTarget.dataset.parseto;
				console.log('parseto', root.parseto);
				// uni.chooseImage({
				// 	count: 1, // 默认9
				// 	sizeType: ['original', 'compressed'],
				// 	sourceType: ['album', 'camera'],
				// 	success: function(res) {
				// 		var tempFilePaths = res.tempFilePaths[0];
				// 		uni.navigateTo({
				// 			url: '../handleImg/handleImg?path=' + tempFilePaths,
				// 		})
				// 	}
				// })
				uni.chooseImage({
					success: (res) => {
						// 设置url的值，显示控件
						this.url = res.tempFilePaths[0];
					}
				});
			},
			onok(ev) {
				this.path = ev.path;
				this.url = "";
				this.uploadImg(this.path);
			},
			oncancle() {
				// url设置为空，隐藏控件
				this.url = "";
			},
			//智能识别地址输入框
			parseChange: function(e) {
				this.parseText = e.detail.value
			},

			parse: function(e) {
				let root = this;
				let sign = e.currentTarget.dataset.sign;
				console.log(sign);
				console.log(root.parseText);
				Http.get('parse', {
					parse: root.parseText
				}).then((res) => {
					console.log('---------->', res);
					if (res.data.success) {
						root.applyParseData(res, sign);
					} else {
						wx.showModal({
							title: '提示',
							content: res.data.message,
						})
					}
					root.openparse = false;
				})
			},
		}
	}
</script>

<style>
	Page {
		width: 100%;
		height: 100%;
		background-color: #e4e4e4;
		font-size: 28rpx;
		font-family: sans-serif;
		color: #333;
	}

	.input-class {
		color: #ccc;
	}

	.card {
		background-color: white;
		margin: 6px 9px;
		border-radius: 8rpx;
		overflow: hidden;
	}

	.code {
		line-height: 34px;
		text-align: center;
	}

	.code-text {
		margin-left: 8px;
		color: #539be0;
	}

	.iconfont {
		font-family: iconfont;
		margin: 0rpx;
		display: inline;
		margin-right: 10rpx;
		color: #0593d3;
		font-size: 28rpx;
	}

	.card .row {
		margin-left: 58rpx;
		margin-right: 30rpx;
		border-bottom: 1px solid #d3d3d3;
		padding: 10rpx;
		margin-top: 10rpx;
		position: relative;
	}

	.title-icon-left {
		position: absolute;
		top: 50%;
		left: -6rpx;
		transform: translate(-100%, -50%);
		margin-top: 4rpx;
	}

	.card .row .caption {
		position: relative;
		bottom: 7rpx;
		letter-spacing: 5rpx;
	}

	.card .row .label {
		width: 140rpx;
		text-align: left;
		display: inline-block;
		position: relative;
		bottom: 17rpx;
	}

	.card .row .form-control {
		width: calc(100% - 40rpx);
		display: inline-block;
		font-size: 26rpx;
		padding-right: 40rpx;
	}

	.iconfont {
		font-family: iconfont;
	}

	.row-title {
		position: relative;
		display: flex;
		align-items: center;

	}

	.row-title-left {
		position: relative;
		width: 63rpx;
		height: 24px;
		padding: 12px 0;
	}

	.row-title-left image {
		position: absolute;
		right: 8px;
		width: 16px;
		height: 22px;
	}

	.row-title-left i {
		position: absolute;
		top: 50%;
		right: 5px;
		transform: translate(0, -50%);
		margin: 0;
	}

	.row-title-center {
		position: relative;
		color: #ccc;
		width: calc(100% - 144rpx);
		padding: 12px 0;
	}

	.row-title-center-1 {
		display: flex;
		width: 100%;
	}

	.row-title-center-1-intelligenceWrap {
		position: absolute;
		height: 100%;
		top: 0;
		right: 10px;
		color: #4fae50;
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.row-title-center-1-intelligence {
		padding: 2px 5px;
		border: 1px solid #4fae50;
		border-radius: 3px;
		margin-right: 10rpx;
	}

	.row-title-center-1-intelligence text {
		font-size: 14px;
		color: #4fae50;
		margin-right: 2px;
	}

	.imageParse-icon {
		font-family: iconfont;
		display: inline-block;
		font-size: 32rpx;
	}

	.receiver-title .row-title-center-1-intelligenceWrap {
		color: #ff2c55;
	}

	.receiver-title .row-title-center-1-intelligence {
		border: 1px solid #ff2c55;
	}

	.receiver-title .row-title-center-1-intelligence text {
		color: #ff2c55;
	}

	.receiver-title .row-title-icon {
		color: #ff2c55;
	}

	.recriver-color {
		color: #ff2c55;
	}

	.row-title-center-2 {
		color: #333;
		width: 100%;
	}

	.row-title-center-2-1 {
		display: flex;
		font-size: 16px;
		line-height: 24px;
	}

	.row-title-center-2-1-name {
		margin-right: 23px;
	}

	.row-title-center-2-2 {
		color: #999;
		display: flex;
	}

	.row-title-icon {
		font-family: iconfont;
		width: 62rpx;
		margin: 0;
		padding: 12px 0;
		color: #4fae50;
	}

	.iconRight {
		position: absolute;
		right: 0;
		top: 50%;
		transform: translate(0, -50%);
		margin: 0;
		padding: 10rpx;
		color: #ccd0d2;
	}

	.row-title .iconRight {
		right: 30rpx;
	}

	.pictureRecognition {
		margin-right: 10rpx;
		color: #508bd2;
	}

	.wx-switch-input {
		width: 82rpx !important;
		height: 39rpx !important;
	}

	/*白色样式（false的样式）*/
	.wx-switch-input::before {
		width: 80rpx !important;
		height: 36rpx !important;
	}

	/*绿色样式（true的样式）*/
	.wx-switch-input::after {
		width: 40rpx !important;
		height: 36rpx !important;
	}

	.icon-arrow-right {
		color: #ccd0d2;
	}

	.commodity_screen {
		width: 100%;
		height: 100%;
		position: fixed;
		top: 0;
		left: 0;
		background: #000;
		opacity: 0.5;
		overflow: hidden;
		z-index: 1000;
		color: #fff;
	}

	.commodity_attr_box {
		width: 100%;
		overflow: hidden;
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 2000;
		background: #fff;
		padding-top: 20rpx;
	}

	/* 底部弹窗  */
	.show_top {
		display: flex;
		justify-content: space-between;
		padding: 0 48rpx;
		margin-bottom: 20rpx;
		font-size: 36rpx;
	}

	.show_top_cancel {
		color: #808080
	}

	.show_top_confirm {
		color: #1aad19
	}

	.show_box {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		height: 210rpx;
		margin-bottom: 200rpx;
		padding: 0 30rpx;
	}

	.show_box text {
		height: 85rpx;
		border: 1rpx solid #eee;
		color: #6d6d6d;
		width: 190rpx;
		text-align: center;
		margin: 15rpx 18rpx;
		border-radius: 5rpx;
	}

	.show_box .checked {
		background-color: #0593d3;
		color: #fff
	}

	.otherSomethingType {
		width: 100%;
		display: flex;
		margin: 0 18rpx;
		height: 85rpx;
	}

	.otherSomething {
		text-align: center;
		width: 100%;
		border: 1px solid #9e9e9e;
		line-height: 85rpx;
		height: 85rpx !important;
		color: #808080;
	}

	.otherSomethingButton {
		width: 100rpx;
		line-height: 85rpx !important;
		height: 85rpx !important;
		padding: 0 40rpx;
		color: #25b0ef;
		border: 1px solid #abacad;
		border-left: 0px solid;
	}

	.submit {
		position: fixed;
		bottom: 0;
		left: 0;
		z-index: 10;
		width: 100%;
		height: 46px;
		line-height: 46px;
		background: #2882d8;
		color: white;
		text-align: center;
		font-size: 16px;
	}

	.parsebg {
		position: fixed;
		z-index: 20;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.4);
	}

	.parse {
		position: fixed;
		top: 50%;
		left: 50%;
		z-index: 20;
		width: 280px;
		height: 250px;
		transform: translate(-50%, -50%);
		padding: 20px;
		background: white;
		text-align: center;
		border-radius: 4px;
	}

	.parse-title {
		font-size: 18px;
		margin-bottom: 20px;
		color: black;
	}

	.parse-text {
		font-size: 16px;
		line-height: 16px;
		width: calc(100% - 10px);
		height: 140px;
		border: 1px solid #0593d3;
		border-radius: 4px;
		margin-bottom: 20px;
		padding: 5px;
	}

	.parse-bottom {
		font-size: 16px;
		display: flex;
		justify-content: space-between;
	}

	.parse-button {
		color: white;
		width: calc(100% - 20px);
		padding: 10px;
		background: #0593d3;
		border-radius: 4px;
	}

	.valid {
		position: fixed;
		z-index: 30;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.4);
	}

	.newrow {
		display: flex;
		padding: 10rpx 0;
		text-align: center;
	}

	.newrow-icon {
		position: relative;
		width: 58rpx;
	}

	.newrow-icon text {
		position: absolute;
		top: calc(50% - 3px);
		right: 4px;
		transform: translate(0, -50%);
		margin: 0;
	}

	.newrow-info {
		margin-right: 30rpx;
		width: calc(100% - 88rpx);
		display: flex;
		border-bottom: 1px solid #d3d3d3;
		padding: 3px 0;
	}

	.newlabel {
		width: 65px;
		line-height: 24px;
	}

	.newinput {
		width: calc(100% - 65px);
	}

	.else-input {
		height: 100%;
		line-height: 28px;
	}

	.newrow-info-left {
		display: flex;
		width: calc(50% - 29rpx);
	}

	.newrow-info-right {
		display: flex;
		width: calc(50% + 29rpx);
	}

	.newrow-info-right-text {
		display: flex;
		width: calc(100% - 58rpx);
	}

	.bottom {
		position: fixed;
		bottom: 0;
		left: 0;
		width: calc(100% - 18px);
		line-height: 84rpx;
		margin: 0 9px 10rpx 9px;
		padding: 16rpx 0;
		background: white;
		border-radius: 16rpx;
		border: 1px solid #ddd;
	}

	.protocol {
		height: 28px;
		width: 100%;
		line-height: 19px;
		font-size: 12px;
		color: #bbb;
	}

	.protocol-text {
		color: #2882d8;
	}

	.protocol-icon {
		font-size: 14px;
		margin: 0 4px 0 18px;
	}

	.bottom-operate {
		height: 84rpx;
		display: flex;
		width: 100%;
	}

	.goHome {
		width: 22%;
		height: 100%;
		text-align: center;
		line-height: 40rpx;
		color: #666;
	}

	.home-icon {
		font-family: iconfont;
		font-size: 40rpx;
		margin-top: 10rpx;
	}

	.home-title {
		font-size: 22rpx;
		line-height: 22rpx;
	}

	.newsubmit {
		color: #fff;
		transition: background 0.1s linear;
		width: 74%;
		height: 80rpx;
		line-height: 80rpx;
		padding: 0 16rpx;
		border-radius: 60rpx;
		background-color: #2882d8;
		margin-right: 4%;
	}

	.newsubmit:after {
		content: '';
		border: 0 solid white;
		border-radius: 0;
	}
</style>

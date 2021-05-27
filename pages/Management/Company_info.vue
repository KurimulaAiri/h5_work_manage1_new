<template>
	<view>
		<view class="from">
			<view class="form-cell">
				<view class="form-cell-tit">公司logo：</view>
				<image class="logo_img" :src="logo" mode="" @tap="do_uplogo()"></image>
			</view>
			<view class="form-cell" :class="isEdit ? 'disabled': ''">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>公司名称：</view>
				<input class="form-input " :disabled="isEdit" placeholder="请输入公司名称" v-model="name" />


			</view>
			<view class="form-cell pickers">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>公司地址：</view>
				<view class="form-input" @tap="openAddres">{{region[0] == '' ? ' ' : region[0]}}
					{{region[1] == '' ? region[1] : '/'+region[1]}}
					{{region[2]== '' ? region[2] : '/'+region[2]}}
				</view>
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>详细地址：</view>
				<input class="form-input " placeholder="请输入详细地址" v-model="address" />


			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>所属行业：</view>

				<view class="industry_picker">
					<picker @change="industryPickerChange" :value="industryIndex" :range="industryList">
						<view class="uni-input">{{industryList[industryIndex]}}</view>
					</picker>
				</view>
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>
			</view>
			<view class="form-cell" v-if="industryList[industryIndex] == '其他'">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>其他行业：</view>
				<input class="form-input " placeholder="请输入其他行业名称" v-model="other" />

			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>公司规模：</view>
				<view class="industry_picker">
					<picker @change="companyPickerChange" :value="company_scaleIndex" :range="company_scaleList">
						<view class="uni-input">{{company_scaleList[company_scaleIndex]}}</view>
					</picker>
				</view>
				<image class="right_icon" src="../../static/images/right_icon.png" mode=""></image>

			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>联系人姓名：</view>
				<input class="form-input " placeholder="请输入联系人姓名" v-model="link_man" />

			</view>
			<view class="form-cell">
				<view class="form-cell-tit"><text style="color: #e00;">*</text>联系人手机：</view>
				<input class="form-input " placeholder="请输入联系人手机" v-model="link_tel" />

			</view>
			<view class="form-cell licensepic_input">
				<view class="form-cell-tit">营业执照：</view>
				<image class="licensepic_img" :src="licensepic" mode="" @tap="do_uplicensepic()"></image>
			</view>


		</view>


		<view class="set_button" @tap="submit()">
			保存
		</view>

		<simple-address ref="simpleAddress" :pickerValueDefault="cityPickerValueDefault" @onConfirm="onAddressConfirm"
			themeColor="#007AFF"></simple-address>



	</view>
</template>

<script>
	import simpleAddress from '../../compomets/simple-address/simple-address.nvue';
	import Http from '../../static/utils/http.js';
	export default {
		components: {
			simpleAddress,
		},
		onShow: function(options) {
			this.initQiniuImgUpload()

			if(uni.getStorageSync('is_ent') == true){
				this.is_ent = true
			}else{
				this.is_ent = false	
			}
			this.getCompany();
		},
		data() {
			return {
				region: ['请选择省', '请选择市', '请选择区'],
				cityPickerValueDefault: [0, 0, 1], //地址ndex
				industryList: ['互联网', '软件', '通讯电子', '金融', '商业贸易', '机械设备重工', '旅游酒店餐饮',
					'房产建筑', '文广传媒', '交通物流', '教育培训', '管理咨询服务业', '快速消费品',
					'综合性集团', '光电新材料', '生物医学', '农林渔牧', '石油化工矿产', '制造业',
					'航空航天', '政府公益非编', '其他'
				], //行业数组
				industryIndex: 0, //行业ndex
				company_scaleList: ['0-20人', '20-99人', '100-499人', '500-999人', '1000-9999人', '10000人以上'], //规模数组
				company_scaleIndex: 0, //规模index 传company_scale + 1
				qiniutoken: '', //qiniutoken


				logo: '', //logo
				name: '', //公司名称
				address: '', //详细地址
				industry: '', //所属行业
				other: '', //其他行业 
				company_scale: '', // 公司规模
				link_man: '', //联系人
				link_tel: '', //联系人电话
				licensepic: require('../../static/images/licensepic.png'), //营业执照图片
				isEdit: false, //公司名称是否可编辑
				is_ent:'', //是不是企业版


			}
		},


		methods: {
			// 地址选择器
			openAddres() {
				var receiveInfoNow = uni.getStorageSync('receiveInfoNow');
				if (!(receiveInfoNow.receiver_province == null || receiveInfoNow.receiver_province == '')) {
					//根据label获取
					var index = this.$refs.simpleAddress.queryIndex([receiveInfoNow.receiver_province, receiveInfoNow
						.receiver_city,
						receiveInfoNow.receiver_area
					], 'label');
					this.cityPickerValueDefault = JSON.parse(JSON.stringify(index.index));
				}
				this.$refs.simpleAddress.open();
			},
			//地址选择器--确定
			onAddressConfirm(e) {
				this.region = e.labelArr
			},
			//选择行业
			industryPickerChange: function(e) {
				this.industryIndex = e.target.value
				this.industry = this.industryList[this.industryIndex]
			},
			//选择规模
			companyPickerChange: function(e) {
				this.company_scaleIndex = e.target.value
				this.company_scale = e.target.value + 1 //公司规模 
			},

			//初始化七牛云图片服务器
			initQiniuImgUpload() {
				Http.get('/qiniu_token').then((res) => {
					if (res.data.success) {
						this.qiniutoken = res.data.data.up_token;
					}
				})
			},
			//上传logo
			do_uplogo() {
				var root = this
				uni.chooseImage({
					success: (res) => {
						let tempFilePaths = res.tempFilePaths
						console.log(tempFilePaths)
						uni.uploadFile({
							url: '//upload-z2.qiniup.com/',
							name: 'file',
							filePath: tempFilePaths[0],
							formData: {
								'token': this.qiniutoken

							},

							success: (uploadFileRes) => {
								console.log(uploadFileRes.data);
								root.logo = 'https://qiniu.kuaidimao.top/' + JSON.parse(
									uploadFileRes.data).key
									this.submit('img')
							}
						});
					}
				});
			},
			//上传营业执照
			do_uplicensepic() {
				var root = this
				uni.chooseImage({
					success: (res) => {
						let tempFilePaths = res.tempFilePaths
						console.log(tempFilePaths)
						uni.uploadFile({
							url: '//upload-z2.qiniup.com/',
							name: 'file',
							filePath: tempFilePaths[0],
							formData: {
								'token': this.qiniutoken

							},

							success: (uploadFileRes) => {
								console.log(uploadFileRes.data);
								root.licensepic = 'https://qiniu.kuaidimao.top/' + JSON.parse(
									uploadFileRes.data).key
								this.submit('img')
							}
						});
					}
				});
			},

			//获取公司信息
			getCompany() {
				
				
				var root = this;
				let url = ''
				if(this.is_ent == true){
					 url =  'ent_get_company_info'//企业
				}else{
					 url =  'company_info' //通用
				}
				Http.get(url).then((res) => {
					// uni.showLoading()
					let companyinfo = res.data.data;
					if (companyinfo != null && companyinfo != '') {
						root.status = companyinfo.status;
						var arr = [];
						if ((companyinfo.province != null && companyinfo.province != '') && (companyinfo.city !=
								null &&
								companyinfo.city != '') && (companyinfo.area != null && companyinfo.area != '')) {
							arr = [companyinfo.province, companyinfo.city, companyinfo.area];
						}
						root.logo = (companyinfo.logo == null || companyinfo.logo == '') ? '' : companyinfo.logo;
						root.name = (companyinfo.name == null || companyinfo.name == '') ? '' : companyinfo.name;
						if (companyinfo.industry != null && companyinfo.industry != '') {
							if (companyinfo.industry.substring(0, 2) == '其他') {
								root.industry = companyinfo.industry.substring(0, 2);
								let arr = companyinfo.industry.split('-');
								root.other = arr[1];
							} else {
								root.industry = companyinfo.industry;
							}
							//循环数组 得到行业对应index
							for (let i = 0; i < root.industryList.length; i++) {
								if (root.industry == root.industryList[i]) {
									root.industryIndex = i
									console.log('root.industryIndex', root.industryIndex, root.industryList[root
										.industryIndex])
									break
								}else{
								
									root.industryIndex = 21
									root.other = companyinfo.industry;
								}
							}
					
						}
						
									
						if (companyinfo.company_scale == null || companyinfo.company_scale == '') {
							root.company_scaleIndex = 0; //显示
							root.company_scale = 1;
						}else{
							root.company_scaleIndex = companyinfo.company_scale - 1; //显示
							root.company_scale = companyinfo.company_scale;
						}
							
						root.licensepic = (companyinfo.licensepic == null || companyinfo.licensepic == '') ? '../../static/images/licensepic.png' :
							companyinfo.licensepic;
						root.address = (companyinfo.address == null || companyinfo.address == '') ? '' :
							companyinfo
							.address;
						root.link_man = (companyinfo.link_man == null || companyinfo.link_man == '') ? '' :
							companyinfo
							.link_man;
						root.link_tel = (companyinfo.link_tel == null || companyinfo.link_tel == '') ? '' :
							companyinfo
							.link_tel;
						if (arr.length > 0) { //防止一进页面就出现校验
							root.region = arr;
						}
					
					
					}
					if (root.name != null && root.name != '') {
						root.isEdit = true;
					}
					this.$forceUpdate();
					// uni.hideLoading();

				})
			},
			//提交
			submit(str) {
				console.log('region', this.region);
				var root = this;
				console.log('root.checkInputData()',root.checkInputData())
				if (!root.checkInputData()) {
					return;
				}
				root.industry = root.industryList[root.industryIndex]
				if (root.industry == '其他') {
					root.industry = root.industry + '-' + root.other;
				}
				console.log(root.industry);
				var param = {
					logo: root.logo,
					name: root.name,
					industry: root.industry,
					company_scale: root.company_scale,
					licensepic: root.licensepic,
					province: root.region[0],
					city: root.region[1],
					area: root.region[2],
					address: root.address,
					link_man: root.link_man,
					link_tel: root.link_tel
				};

					if(this.is_ent){
						 Http.post('ent_fill_company_info', param).then((res) => {
						 	if (res.data.success) {
								if(str != 'img'){
									uni.showToast({
										title: res.data.message,
										icon: 'none',
										duration: 2000
									})
								}
						 		
						 	}
						 	
						 })
					}else{
						 Http.put('company_info', param).then((res) => {
						 	if (res.data.success) {
								if(str != 'img'){
						 		uni.showToast({
						 			title: res.data.message,
						 			icon: 'none',
						 			duration: 2000
						 		})
								}
						 	}
						 	
						 })
					}
				root.getCompany();


			},
			
			//检查各个输入框不为空、正则判断
			checkInputData() {
				let root = this;
				
				if (root.name == '' || root.name == null) {
			
					uni.showToast({
						title: '请输入公司名称',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				if (root.region[0] == '请选择省' || root.region[1] == '请选择市' || root.region[2] == '请选择区') {
					
					uni.showToast({
						title: '请先选择省市区',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				if (root.address == '' || root.address == null) {
					uni.showToast({
						title: '请先输入详细地址',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				//手机号验证
				if ((root.link_man == '' || root.link_man == null)) {
				
					uni.showToast({
						title: '请先输入联系人姓名',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				//手机号验证
				if ((root.link_tel == '' || root.link_tel == null)) {
				
					uni.showToast({
						title: '请先输入联系人手机',
						icon: 'none',
						duration: 2000
					})
					return false;
				}
				// 手机正则 /^1[3456789]\d{9}$/ 固话正则 /^(\d3,4|\d{3,4}-)?\d{7,8}$/
				if (root.link_tel != '' && root.link_tel != null) {
					if ((root.link_tel).match(/^1[3456789]\d{9}$/) || (root.link_tel).match(
						/^(\d3,4|\d{3,4}-)?\d{7,8}$/)) {} else {
						uni.showToast({
							title: '错误手机号码',
							icon: 'none',
							duration: 2000
						})
						return false;
					}
				}



				return true;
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
		overflow-x: hidden;
	}

	.from {

		height: auto;
		background-color: #ffffff;
		width: 700rpx;
		border-radius: 20rpx;
		margin: 25rpx 30rpx;
	}

	.form-cell {
		height: 88rpx;
		line-height: 88rpx;
		border-bottom: 1px solid #e2e2e2;
		font-size: 30rpx;
		color: #333333;
		position: relative;
		margin: 0 30rpx;


	}

	.form-cell:last-child {
		border-bottom: none
	}

	.form-cell-tit {
		width: 210rpx;
		display: inline-block;
		color: #333;
		height: 88rpx;
		line-height: 88rpx;
	}





	.right_icon {
		width: 15rpx;
		height: 26rpx;
		position: absolute;
		right: 0;
		top: 30rpx;

	}

	.form-input {
		color: #333;
		font-size: 28rpx;
		vertical-align: text-bottom;
		display: inline-block;
	}

	.form-input:focus {
		padding-left: 10rpx;
	}

	.Code_input .form-input {
		width: 30%;
	}

	.Code_btn {
		width: 180rpx;
		height: 50rpx;
		background-color: #2882d8;
		border-radius: 10rpx;
		text-align: center;
		margin: 0 auto;
		font-size: 28rpx;
		color: #ffffff;
		line-height: 50rpx;
		position: absolute;
		top: 20rpx;
		right: 0;
		z-index: 9;

	}

	.section-wrap-icon {
		font-family: iconfont;
		flex-shrink: 0;
		width: 40rpx;
		height: 100%;
		/* padding-left: 6px;
		padding-right: 6px; */
		font-size: 20px;
		color: #bbb;
		vertical-align: middle;

	}

	.form-cell .section-wrap-icon {
		position: absolute;
		top: 0;
		right: 0rpx;
	}

	.Code_input .section-wrap-icon {
		right: 30%;
	}

	.set_button {
		width: 250rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		text-align: center;
		margin: 0 auto;
		font-size: 32rpx;
		color: #ffffff;
		line-height: 80rpx;
		font-weight: bold;
		margin-bottom: 40rpx;
		margin-top: 60rpx;
	}

	.pickers .form-input {
		vertical-align: middle;
		width: 62%;
		margin-top: -4rpx
	}

	.pickers {
		height: auto;
		line-height: 40rpx;
	}

	.logo_img { 
		width: 70rpx;
		height: 70rpx;
		vertical-align: middle;
		background-color: #2882d8;
		border-radius: 50%;
	}

	.industry_picker {
		display: inline-block;
		width: 62%;
	}

	.licensepic_input {
		height: 228rpx;
		line-height: 228rpx;
	}

	.licensepic_img {
		width: 160rpx;
		height: 160rpx;
		vertical-align: middle;
		border-radius: 20rpx;

	}

	.disabled {
		background-color: #f6f7fb;
		border-color: #e4e7ed;
		color: #8fa3b8;
		cursor: not-allowed;
	}
</style>

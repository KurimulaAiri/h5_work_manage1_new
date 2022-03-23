/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/24
* @Description:搜索
*/
<template>
	<view>
		<view class="wrap">
			<view class='section'>
				<view class='section-wrap'>
					<view class='section-wrap-icon'>&#xe6d8;</view>
					<input class='section-wrap-input' placeholder='姓名/号码/单号/邮寄码' placeholder-class="placeholder" @input='keywordChange'
					 v-model="searchInfo.keyword"></input>
				</view>
				<view class='section-scan' @tap='scan'>&#xe899;</view>
			</view>
			<view class='section-title'>
				<text class='section-title-icon'>&#xe673;</text>
				<text class='section-title-icon-text'>快速查询</text>
			</view>
			<view class='section'>
				<view class='section-view' @tap='quickSearch' data-option='1'>今日</view>
				<view class='section-view' @tap='quickSearch' data-option='2'>昨日</view>
				<view class='section-view' @tap='quickSearch' data-option='3'>本周</view>
			</view>
		</view>
		<view class='wrap-second'>
			<view class='section-title' style='padding-bottom:0'>
				<text class='section-title-icon'>&#xe632;</text>
				<text class='section-title-icon-text'>高级查询</text>
			</view>

			<view class='section-title'>
				<text class='section-title-icon-text'>下单时间</text>
			</view>
			<view class='section'>
				<view class='section-view2'>
					<picker mode="date" :value="searchInfo.create_starttime" @change="bindStartTimeChange" :style='searchInfo.create_starttime==""?"color:#bbb":""'
					 :end="searchInfo.create_endtime"><view>{{searchInfo.create_starttime==""?"开始时间":searchInfo.create_starttime}}</view></picker>
				</view>
				<view>-</view>
				<view class='section-view2'>
					<picker mode="date" :value="searchInfo.create_endtime" @change="bindEndTimeChange" :style='searchInfo.create_endtime==""?"color:#bbb":""'
					 :start="searchInfo.create_starttime"><view>{{searchInfo.create_endtime==""?"结束时间":searchInfo.create_endtime}}</view></picker>
				</view>
			</view>

			<view class='section-title'>
				<text class='section-title-icon-text'>快递公司类型</text>
			</view>
			<view class='section'>
				<view class='section-view3'>
					<picker @change="bindShipperChange" :value="shipper_index" :range="shipper_nameArr"><view>{{shipper_nameArr[shipper_index]}}</view></picker>
				</view>
			</view>
			

		<!-- 	<view class='section-title'>
				<text class='section-title-icon-text'>物流状态</text>
			</view>
			<view class='section'>
				<view class='section-view' :style='statusIndex0?"color: #2882d8;border: 1px solid #2882d8;":""' @tap='changeStatus' data-index='0'>已打印</view>
				<view class='section-view' :style='statusIndex1?"color: #2882d8;border: 1px solid #2882d8;":""' @tap='changeStatus' data-index='1'>已揽件</view>
				<view class='section-view' :style='statusIndex2?"color: #2882d8;border: 1px solid #2882d8;":""' @tap='changeStatus' data-index='2'>运输中</view>
			</view>
			<view class='section' style='margin-top:14px;'>
				<view class='section-view' :style='statusIndex3?"color: #2882d8;border: 1px solid #2882d8;":""' @tap='changeStatus' data-index='3'>派送中</view>
				<view class='section-view' :style='statusIndex4?"color: #2882d8;border: 1px solid #2882d8;":""' @tap='changeStatus' data-index='4'>已签收</view>
				<view class='section-view-else'></view>
			</view> -->

		<!-- 	<view class='section-title'>
				<text class='section-title-icon-text'>地区搜索</text>
			</view>
			<view class='section'>
				<view class='section-view3' @tap='goSearchPlace'>{{searchInfo.area_search==""?"全国":searchInfo.area_search}}</view>
			</view> -->
			
			<view class='section-title'>
				<text class='section-title-icon-text'>企业微信审批状态</text>
			</view>
			<view class='section'>
				<view class='section-view3'>
					<picker @change="changeStatusByWechat" :value="approve_statusIndex" :range="status_arr" range-key="name"><view>{{status_arr[approve_statusIndex].name||'全部'}}</view></picker>
				</view>
			</view>
		</view>
		<view class='bottom'>
			<view class='reset' @tap='reset'>重置</view>
			<view class='search' @tap='search'>搜索</view>
		</view>
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onLoad: function() {
			this.getExpress();
			//默认填充最近一个月的时间
			this.setDefaultTime()
		},
		onShow: function() {
			let area_search = uni.getStorageSync("area_search");
			if (area_search != "" && area_search != null) {
				let searchInfo = this.searchInfo;
				searchInfo.area_search = area_search;
				this.searchInfo = searchInfo
				uni.removeStorageSync("area_search")
			}
		},
		data() {
			return {
				searchInfo: {
					approve_status: "", //审批状态，全部不传，传状态则查对应状态：1-审批中；2-已同意；3-已驳回；4-已转审
					keyword: "",
					create_starttime: "",
					create_endtime: "",
					shipper_code: "",
					status: "",
					biz_code: 7005,
				},
				searchReset: {
					approve_status: "", //审批状态，全部不传，传状态则查对应状态：1-审批中；2-已同意；3-已驳回；4-已转审
					keyword: "",
					create_starttime: "",
					create_endtime: "",
					shipper_code: "",
					status: "",
					biz_code: 7005,
				},
				shipper_nameArr: [],
				shipper_codeArr: [],
				shipper_index: 0,
				statusIndex: [0, 0, 0, 0, 0],
				statusValue: [1, 2, 3, 4, 5],
				statusIndex0:false,
				statusIndex1:false,
				statusIndex2:false,
				statusIndex3:false,
				statusIndex4:false,
				status_arr:[{name:"全部"},{name:"审批中"},{name:"已通过"},{name:"已驳回"},{name:"已取消"},{name:'未提交'}],
				approve_statusIndex:0,
			}
		},
		methods: {
			//企业微信状态改变
			changeStatusByWechat(option){
				console.log(option.detail.value,'12321213')
				//企业微信审批状态参数
				// this.searchInfo.create_endtime = option.detail.value;
				this.approve_statusIndex = option.detail.value
			},
			setDefaultTime(){
				let startTime=this.$moment().add(-1,'month').format('YYYY-MM-DD');
				let endTime=this.$moment().format('YYYY-MM-DD');
				// console.log(startTime,endTime);
				this.searchInfo.create_starttime = startTime;
				this.searchInfo.create_endtime = endTime;
			},
			//获取可选包裹
			getExpress() {
				let root = this;
				var openid = uni.getStorageSync('openid');
				Http.get('wxa_selectexpress', {
					'wc_openid': openid
				}).then(
					(res) => {
						var arr = ['全部'];
						var arr1 = [""];
						for (var i = 0; i < res.data.data.length; i++) {
							arr.push(res.data.data[i].shipper_name)
							arr1.push(res.data.data[i].shipper_code)
						}
						this.shipper_nameArr = arr
						this.shipper_codeArr = arr1
					}
				)
			},
			//条件搜索输入框
			keywordChange: function(e) {
				let searchInfo = this.searchInfo;
				searchInfo.keyword = e.detail.value
				this.searchInfo = searchInfo
			},
			//扫码
			scan: function() {
				let root = this;
				let searchInfo = root.searchInfo;
				uni.scanCode({
					success: (res) => {
						searchInfo.keyword = res.result;
						this.searchInfo = searchInfo
						uni.setStorageSync("searchInfo", searchInfo);
						uni.navigateBack({
							delta: 1
						})
					}
				})
			},
			//快速搜索
			quickSearch: function(options) {
				let root = this;
				let searchInfo = root.searchReset;
				let option = options.currentTarget.dataset.option;
				let curDate = new Date();
				let preDate = new Date(curDate.getTime() - 24 * 60 * 60 * 1000); //前一天
				let day = curDate.getDay();
				let weekDate = new Date(curDate.getTime() - 24 * 60 * 60 * 1000 * day); //本周
				if (option == 1) {
					searchInfo.create_starttime = root.format(curDate);
					searchInfo.create_endtime = root.format(curDate);
				} else if (option == 2) {
					searchInfo.create_starttime = root.format(preDate);
					searchInfo.create_endtime = root.format(preDate);
				} else if (option == 3) {
					searchInfo.create_starttime = root.format(weekDate);
					searchInfo.create_endtime = root.format(curDate);
				}
				uni.setStorageSync("searchInfo", searchInfo);
				uni.navigateBack({
					delta: 1
				})
			},
			format: function(myDate) {
				let year = myDate.getFullYear();
				let month = myDate.getMonth() + 1;
				let day = myDate.getDate();
				let format = year + "-" + month + "-" + day;
				return format
			},
			//下单时间--开始时间选择器
			bindStartTimeChange: function(option) {
				let searchInfo = this.searchInfo;
				searchInfo.create_starttime = option.detail.value;
				this.searchInfo = searchInfo
			},
			//下单时间--结束时间选择器
			bindEndTimeChange: function(option) {
				let searchInfo = this.searchInfo;
				searchInfo.create_endtime = option.detail.value;
				this.searchInfo = searchInfo
			},
			//包裹类型选择器  
			bindShipperChange: function(option) {
				this.shipper_index = option.detail.value
			},
			//物流状态选择
			changeStatus: function(option) {
				var root = this
				let index = option.currentTarget.dataset.index;
				switch (index){
					case '0':
						this.statusIndex0 = !this.statusIndex0
					break;
					case '1':
						this.statusIndex1 = !this.statusIndex1
					break;
					case '2':
						this.statusIndex2 = !this.statusIndex2
					break;
					case '3':
						this.statusIndex3 = !this.statusIndex3
					break;
					default:
						this.statusIndex4 = !this.statusIndex4
				}
				let statusIndex1 = root.statusIndex;
				if (statusIndex1[index] == 0) {
					statusIndex1[index] = 1;
				} else if (statusIndex1[index] == 1) {
					statusIndex1[index] = 0;
				}
				root.statusIndex = statusIndex1
			},
			//地区选择
			goSearchPlace: function() {
				uni.navigateTo({
					url: '../search-place/search-place',
				})
			},
			//重置
			reset: function() {
				let searchInfo = this.searchReset;
				this.searchInfo = searchInfo
				this.statusIndex = [0, 0, 0, 0, 0]
				this.statusIndex0 = false
				this.statusIndex1 = false
				this.statusIndex2 = false
				this.statusIndex3 = false
				this.statusIndex4 = false
				this.shipper_index = 0
			},
			//搜索
			search: function() {
				let root = this;
				let searchInfo = root.searchInfo;
				if(root.approve_statusIndex == 0) {
					searchInfo.approve_status = ''
				}else{
					searchInfo.approve_status = root.approve_statusIndex
				}
				searchInfo.status = root.getStatus();
				searchInfo.shipper_code = root.shipper_codeArr[root.shipper_index];
				uni.setStorageSync("searchInfo", searchInfo);
				uni.navigateBack({
					delta: 1
				})
			},
			//获取status的格式
			getStatus() {
				let statusIndex = this.statusIndex;
				let statusValue = this.statusValue;
				let status = [];
				for (let i = 0; i < statusIndex.length; i++) {
					if (statusIndex[i] == 1) {
						status.push(statusValue[i])
					}
				}
				if (status.length == 0) {
					return ""
				} else {
					status = status.join(",")
					return status
				}
			},
		}
	}
</script>

<style>
	page {
		background: white;
	}

	.wrap {
		background: white;
		padding: 12px 16px;
		border-bottom: 6px solid #eeeeee;
	}

	.wrap-second {
		background: white;
		padding: 12px 16px;
		margin-bottom: 6px;
		padding-top: 2px;
		padding-bottom: 70px;
	}

	.section {
		width: 100%;
		display: flex;
		height: 32px;
		line-height: 32px;
		justify-content: space-between;
		font-size: 14px;
		color: #737373;
		margin-bottom: 6px;
	}

	.section-view {
		width: 90px;
		height: 28px;
		line-height: 28px;
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		text-align: center;
	}

	.section-view-else {
		width: 90px;
		height: 28px;
	}

	.section-view-select {
		color: #2882d8;
		border: 1px solid #2882d8;
	}

	.section-view2 {
		width: 138px;
		height: 28px;
		line-height: 28px;
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		text-align: center;

	}

	.section-view3 {
		width: 100%;
		height: 28px;
		line-height: 28px;
		border: 1px solid #e5e5e5;
		border-radius: 4px;
		text-align: center;
	}

	.section-wrap {
		border-radius: 4px;
		border: 1px solid #e5e5e5;
		flex-shrink: 1;
		display: flex;
		width: 100%;
		height: 100%;
	}

	.section-wrap-icon {
		font-family: iconfont;
		flex-shrink: 0;
		width: 30px;
		height: 100%;
		padding-left: 6px;
		padding-right: 2px;
		font-size: 18px;
		color: #bbb;
		vertical-align: middle;
	}

	.section-wrap-input {
		flex-shrink: 1;
		width: 100%;
		height: 100%;
		vertical-align: middle;
	}

	.placeholder {
		color: #ccc;
	}

	.section-scan {
		font-family: iconfont;
		padding-left: 14px;
		width: 20px;
		flex-shrink: 0;
		line-height: 32px;
		color: #2882d8;
		font-size: 25px;
	}

	.section-title {
		font-size: 14px;
		padding: 8px 0;
		color: #737373;
		line-height: 22px;

	}

	.section-title-icon {
		font-family: iconfont;
		color: #2882d8;
		margin-right: 12px;
		font-size: 20px;
		line-height: 22px;
		vertical-align: middle;
	}

	.section-title-icon-text {
		line-height: 22px;
		vertical-align: middle;
	}

	.bottom {
		position: fixed;
		bottom: 0;
		left: 0;
		width: calc(100% - 30px);
		padding: 10px 15px;
		background: rgba(255, 255, 255, 0.6);
		display: flex;
		justify-content: space-between;
		font-size: 16px;
		letter-spacing: 2px;
		box-shadow: 0 0 1px 1px #ccc;
	}

	.reset {
		height: 38px;
		width: 244rpx;
		line-height: 38px;
		border-radius: 6px;
		border: 1px solid #bbbbbb;
		color: #666666;
		text-align: center;
	}

	.search {
		width: 410rpx;
		height: 38px;
		line-height: 38px;
		border-radius: 6px;
		background: #2882d8;
		color: white;
		text-align: center;
	}
	@media screen and (min-width: 750px) {

		.bottom{
			width: 375px !important;
			left: 50% !important;
			margin-left: -187.5px !important;
			 font-size: 16px !important;
		}
	
		
	}
	
</style>

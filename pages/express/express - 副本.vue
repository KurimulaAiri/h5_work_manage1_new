/**
* @Company 厦门流通宝科技有限公司
* @author czq
* @date 2020/03/16
* @Description:下单页
*/
<template>
	<view style="height: 100%;position: relative;">
		<!--顶部店铺信息及信息认证-->
		<view class="top">
			<view class='top-left'>
				<image :src='shopinfo.logo_url' mode='scaleToFill' class='logo_img' @click="goStoreInfo()"></image>
				<view class='top-left-info'>
					<view class='shop_name'>{{shopinfo.site_name==''?'流通宝':shopinfo.site_name}}{{shopinfo.ordersite_name==""?"":"("}}{{shopinfo.ordersite_name==""?"":shopinfo.ordersite_name}}{{shopinfo.ordersite_name==""?"":")"}}</view>
					<view class='tishi'>请认真核对
						<text>电话</text>和
						<text>地址</text>
					</view>
				</view>
			</view>
			<!--#ifndef MP-ALIPAY -->
			<view class='top-right' @click='goAuthenticate()'>
				<text class='iconfont'>&#xe622;</text>{{shopinfo.authenticationInfo}}
			</view>
			<!--#endif-->
		</view>
		<!--顶部店铺信息及信息认证-->
		<scroll-view scroll-y='true' style="height: 100%;">
			<!--收件人信息-->
			<view class="wrap">
				<view class="showError" v-if="doShow">{{something}}</view>
				<view class="Btn">
					<view class='info-icon'>
						<image src='/static/images/receiver_icon.png'></image>
					</view>
					<view class="Btn-body" @click="goInputReceiver()">
						<view class="rec_info">
							<view class='name-tel'>
								<view class="name">{{receiverinfo.receiver_name}}</view>
								<view class="phone">{{receiverinfo.receiver_phone}}<text v-if="receiverinfo.receiver_tel">({{receiverinfo.receiver_tel}})</text></view>
							</view>
							<view class='company' v-if="receiverinfo.receiver_company != ''">{{receiverinfo.receiver_company}}</view>
							<view class="address" v-if="receiverinfo.receiver_province">{{receiverinfo.receiver_province+' / '+ receiverinfo.receiver_city+' / '+receiverinfo.receiver_area+' / '+receiverinfo.receiver_address}}</view>
						</view>
						<view class="rec_empty" v-if="!receiverinfo.receiver_province">请填写收件地址/分享给收件人填写</view>
					</view>
					<!-- <view class='line'></view> -->
					<view style="flex-direction:column;display:flex;">
						<!-- #ifdef MP-WEIXIN -->
						<view class="Arrow_r" style="height:45rpx;line-height:50rpx;margin-left: 35rpx" @click.stop="goReceiverList()">&#xe711;</view>
						<!-- #endif -->
						<!-- #ifdef MP-ALIPAY || H5-->
						<view class="Arrow_r" style="height:45rpx;line-height:50rpx;margin-left: 5rpx" @click.stop="goReceiverList()">&#xe711;</view>
						<!-- #endif -->
						<!-- #ifndef APP-PLUS || H5 || MP-QQ -->
						<!--分享收件人信息-->
						<!-- #ifdef MP-WEIXIN -->
						<button open-type="share" class="button1" style="background-color: transparent;border: 0rpx;outline: 0rpx;width: 50rpx; padding-right: 80rpx;"
						 size="mini">
							<view class='Arrow_r' style="height:45rpx;line-height:50rpx" @click="goShareReceiver()">&#xe6f2;</view>
						</button>
						<!-- #endif -->
						<!-- #ifdef MP-ALIPAY -->
						<button open-type="share" class="button1" style="background-color: transparent;border: 0rpx;outline: 0rpx;width: 40rpx; padding-right: 40rpx;"
						 size="mini">
							<view class='Arrow_r' style="height:45rpx;line-height:50rpx">&#xe6f2;</view>
						</button>
						<!-- #endif -->
						<!--分享收件人信息-->
						<!-- #endif -->
					</view>
				</view>
				<!--收件人信息-->
				<!--寄件人信息-->
				<view class="Btn" :style="shopinfo.lock_sender == '1' ?'background: #EDEDED;':''" v-if='!(vermode == 2 && shopinfo.lock_sender == 1)'>
					<view class='info-icon'>
						<image src='/static/images/sender_icon.png'></image>
					</view>
					<view class="Btn-body" @click="shopinfo.lock_sender == 1?'':goInputSender()">
						<view class="sed_info">
							<view class='name-tel'>
								<view class="name">{{senderinfo.sender_name}}
									<text style="color:red;font-size:32rpx;margin-left:8px;font-family: iconfont;" v-if="shopinfo.lock_sender==1">&#xe625;</text>
								</view>
								<view class="phone">{{senderinfo.sender_phone}}<text v-if="senderinfo.sender_tel">({{senderinfo.sender_tel}})</text></view>
							</view>
							<view class='company' v-if="(senderinfo.sender_company&&shopinfo.lock_co_name==0) != ''||(shopinfo.co_name_setting!=''&&shopinfo.lock_co_name==1)">{{shopinfo.lock_co_name==1?shopinfo.co_name_setting:senderinfo.sender_company}}</view>
							<view class="address" v-if="senderinfo.sender_province">{{senderinfo.sender_province+' / '+ senderinfo.sender_city+' / '+senderinfo.sender_area+' / '+senderinfo.sender_address}}</view>
						</view>
						<view class="sed_empty" v-if="!senderinfo.sender_province">请填写寄件地址</view>
					</view>
					<!-- <view class='line'></view> -->
					<view class="Arrow_r" @click.stop="shopinfo.lock_sender==1?'':goSenderList()">&#xe711;</view>
				</view>
				<!--寄件人信息-->
				<!--各种模式面板组件-->
				<!-- {{vermode}} -->
				<!-- style="opacity: 0.5; pointer-events: none;" -->
				<view :style="styleNone">
					<!--正常模式-->
					<normal-mode is='normalMode' :express-data.sync='expressData' @handleExpressChange='handleExpressChange'
					 @handlePayTyprChange='handlePayTyprChange' @handleExpTypeChange='handleExpTypeChange' @showModalStatus='showModalStatus'
					 @showMore='showMore' v-if="vermode == 0">
					</normal-mode>
					<!--包邮模式-->
					<free-freight-mode is='freeFreightMode' :express-data.sync='expressData' @handleExpressChange='handleExpressChange'
					 @handleExpTypeChange='handleExpTypeChange' @showModalStatus='showModalStatus' @showMore='showMore' @radioChange='radioChange'
					 @inputWeight='inputWeight1' @inputCost='inputCost' v-if="vermode == 1">
					</free-freight-mode>
					<!--简洁模式-->
					<concise-mode is='conciseMode' :express-data.sync='expressData' @handleExpressChange='handleExpressChange' v-if="vermode == 2">
					</concise-mode>
					<!--企业模式-->
					<company-mode is='companyMode' :express-data.sync='expressData' @handleExpressChange='handleExpressChange'
					 @handleExpTypeChange='handleExpTypeChange' @handlePayTyprChange='handlePayTyprChange' @showModalStatus='showModalStatus'
					 @showMore='showMore' v-if="vermode == 3">
					</company-mode>
					<!--政务模式-->
					<government-mode is='governmentMode' :express-data.sync='expressData' @tapIdcartinfo='tapIdcartinfo' v-if="vermode == 4">
					</government-mode>
					<!--保单模式-->
					<policy-mode is='policyMode' :express-data.sync='expressData' @showPolicyModal='showPolicyModal'
					 @inputWarrantyCost='inputWarrantyCost' @inputCarId='inputCarId' v-if="vermode == 5">
					</policy-mode>
					<!--各种模式面板组件-->
					<!-- 更多设置-->
					<view class="more-content">
						<view class="chooseExpress">
							<view class="row" style="margin-bottom:20rpx">
								<view class="cell" v-if="shopinfo.insure_setting != 0">
									<view class="label" style="margin-right: 25rpx">保价</view>
									<view class="input-2">
										<input @input="inputPrice" cursor-spacing="60" placeholder="0" class="input-width-s" type="digit" :value="expressData.form.insured_value" />
										<label>(￥)</label>
									</view>
								</view>
								<view class="row">
									<view class="cell">
										<view class="label">重量</view>
										<view class="input-2">
											<input @input="inputWeight" @blur="inputWeightBlur" cursor-spacing="15" class="input-width-s" type="digit"
											 :value="expressData.form.eps_weight" />
											<label>(kg)</label>
										</view>
									</view>
									<view class="cell"></view>
								</view>
							</view>
							<view v-if='expressData.form.eps_shipper_code == "ANE"' style="font-size: 14px;">
								注:安能保价为空或小于2000时,默认2000。
							</view>
							<view class="row" style="margin-bottom:20rpx" v-if='expressData.form.eps_shipper_code == "ANE"'>
								<view class="cell">
									<view class="label">体积</view>
									<view class="input-2">
										<input @input="inputEpsVolume" cursor-spacing="60" placeholder="0" style="width: 150rpx;" class="input-width-s"
										 type="digit" :value="expressData.form.eps_volume" />
										<label>(m³)</label>
									</view>
								</view>
							</view>
							<view class="row" style="margin-bottom:20rpx" v-if="shopinfo.extra_setting != 0 || shopinfo.return_setting != 0">
								<view class="cell" v-if="shopinfo.extra_setting != 0">
									<view class="label">额外费用</view>
									<view class="input-2">
										<input @input="inputExtra" cursor-spacing="60" placeholder="0" style="width: 150rpx;" class="input-width-s"
										 type="digit" :value="expressData.form.extra_fee" />
										<label>(￥)</label>
									</view>
								</view>
								<view class="row">
									<view class="cell" v-if="shopinfo.return_setting != 0 && (expressData.form.eps_shipper_code == 'SF' || expressData.form.eps_shipper_code == 'SFM' || expressData.form.eps_shipper_code == 'KYE' || expressData.form.eps_shipper_code == 'SURE' || expressData.form.eps_shipper_code == 'UC')">
										<view class="label" style="margin-right: 20rpx">签回单</view>
										<switch class="wx-switch-input" color="#13CE66" :checked="expressData.form.isChecked" @change="switchReturnChange" />
									</view>
									<view class="cell"></view>
								</view>
							</view>
						</view>
					</view>
				</view>

				<!-- 物品类型弹出框 -->
				<view class="commodity_screen" @click.stop='hideModalStatus' v-if="expressData.showModalStatus"></view>
				<view class="commodity_attr_box" v-if="expressData.showModalStatus">
					<view class='show_top'>
						<view class='show_top_cancel' @click.stop='hideModalStatus'>取消</view>
						<view class='show_top_confirm' @click.stop='confirmModalStatus'>确定</view>
					</view>
					<view class="show_box">
						<block v-for="(item,index) in expressData.goodsType" :key='index'>
							<text @click.stop="selectGoodsType(index)" :class='item.checked'>{{item.value}}</text>
						</block>
						<view class="otherSomethingType" v-if="expressData.chooseIndex==5">
							<input class='otherSomething' placeholder='您想要寄什么' :value="expressData.othergoodsType=='其他'?'':expressData.othergoodsType"
							 @input="changeOthergoodsType"></input>
							<view class="otherSomethingButton" @click.stop='confirmOtherGood'>确定</view>
						</view>
					</view>
				</view>

				<!-- 保单类型弹出框 -->
				<view class="commodity_screen" @click.stop="hidePolicyModal" v-if="expressData.showPolicyModal"></view>
				<view class="commodity_attr_box" v-if="expressData.showPolicyModal">
					<view class='show_top'>
						<view class='show_top_cancel' @click.stop='hidePolicyModal'>取消</view>
						<view class='show_top_confirm' @click.stop='confirmPolicyModal'>确定</view>
					</view>
					<scroll-view scroll-y='true'>
						<view class="show_box">
							<checkbox-group @change='checkboxPolicyChange' style="width: 100%;">
								<label class="uni-list-cell" v-for="(item,index) in expressData.policyArray" :key='index'>
									<view>
										<checkbox :value="item.value" :checked="item.checked"></checkbox>
									</view>
									<view>{{item.value}}</view>
								</label>
							</checkbox-group>
						</view>
					</scroll-view>
				</view>

				<!-- 更多设置弹出框 -->
				<view class="more-info" v-if="expressData.showMoreInfo">
					<view class="more-header">
						<view class="more-title-l">更多设置</view>
						<view class="more-title-r" @click="finishMoreInfo">完成</view>
					</view>
					<view class="more-content">
						<view class="chooseExpress">
							<view class="row">
								<view class="cell">
									<view class="label yewutype">业务类型</view>
									<view class="content">
										<picker class="inputs" mode="selector" :range="expressData.expTypeArray" :value="expressData.expTypeIndex"
										 @change="handleExpTypeChange">
											<view>{{expressData.expTypeArray[expressData.expTypeIndex] || '请选择'}}</view>
										</picker>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
				<view class="shade" v-if="expressData.shade" @click="finishMoreInfo"></view>
				<!-- 智选物流弹出框 -->


				<min-popup :show="show_pop" @close="close" v-if="shopinfo.logistic_setting == 1 && edition == 'ent' ">
					<view class="title">智选物流<text>（*价格仅供参考，实际以快递公司收费为准。）</text></view>
					<view class="eps_quantity_z">
						<view>预估重量</view>
						<view class="content">
							<view v-for="(item, index) in mydata" :key="item.name" style="display: flex;padding-left: 12px;">
								<lxc-count @handleCount="weigthChange" :index="index" :value="eps_weight_yg" :delayed="100"></lxc-count>
								<!-- <view style="margin-left: 10px">{{item.num}}</view> -->
							</view>
						</view>
					</view>
					<view>
						<scroll-view scroll-y="true" class="scroll-Y">
							<view class="minPopup" v-for="(item,index) in zxExpresslist" :key='index'>

								<view class="logo">
									<image :src="item.imgUrl|| logo_url"></image>
								</view>

								<view class="mi">
									<view>
										<!-- {{item.serviceName == '' ? '标准快递' : item.serviceName}} -->
										<span class="exress_name">{{ item.full_name }}</span>
										<span class="isCheap" v-if="item.cheap">最便宜</span>
										<span class="isFast isFast_color" v-if="item.fast">最快</span>
									</view>
									<view class="mark_massage">{{ item.eps_type_name }}&nbsp;&nbsp;{{ item.pay_type_name }}</view>
								</view>

								<view class="r_c">{{ item.cost }}</view>
								<view class="r_c2">
									<radio-group @change="radioChangeExpress">
										<view>
											<radio :value="item.id" :checked="index === current" />
										</view>
									</radio-group>

								</view>
							</view>
						</scroll-view>
					</view>

					<view class="v-mini-btn">
						<button class="mini-btn" type="default" size="mini" @tap="goIntelligentS">确认</button>

					</view>

				</min-popup>

				<!-- <button @click="showPop" >弹出POP</button> -->
				<!-- 多台打印机弹出框 -->
				<min-popup :show="show_pop_printer" @close="close_printer">
					<view class="title">打印机列表<text>（*请选择一下列表中任意一个打印机打印）</text></view>

					<view class="minPopup" v-for="(item, index) in printer_list" :key='index'>

						<view class="mi" @click="order_confirm_printe(item)">
							{{item.printer_sn|printerFormat}}
						</view>


					</view>

				</min-popup>
				<!--批量寄件，multitude（是否批量寄件，1开启，0关闭）-->
				<!-- style="opacity: 0.5; pointer-events: none;" -->
				<view :style="styleNone">
					<view v-if="multitude == 1">
						<view class="eps_quantity">
							<view  v-if="expressData.express[expressData.expressIndex].support_sub_order == 1"> <!-- 子母单 -->
								<view >包裹数量</view> 
								<view class="content">
									<view v-for="(item, index) in mydata" :key="item.name" style="display: flex;padding-left: 12px;">
										<lxc-count @handleCount="handleCountClick" :index="index" :value="eps_quantity" :delayed="100"></lxc-count>
										<!-- <view style="margin-left: 10px">{{item.num}}</view> -->
									</view>
								</view>
								
							</view>
							<view v-else> <!-- 非子母单 -->
								<view >下单数</view>
								<view class="content">
									<view v-for="(item, index) in mydata" :key="item.name" style="display: flex;padding-left: 12px;">
										<lxc-count @handleCount="handleCountClickBatchNum" :index="index" :value="receiverBatchNum" :delayed="100"></lxc-count>
										<!-- <view style="margin-left: 10px">{{item.num}}</view> -->
									</view>
								</view>
								
							</view>
						
							
							
						</view>
						<view class="sub_print" v-if="expressData.express[expressData.expressIndex].support_sub_order == 1 && shopinfo.print_enable != 3"> <!-- 子母单 -->
							<radio-group class="sub_print_g" @change="radioChangePrint">
								<label class="uni-list-cell uni-list-cell-pd" v-for="(item, index) in items" :key="item.value">
									<view>
										<radio :value="item.value" :checked="index === cur" />
									</view>
									<view>{{ item.name }}</view>
								</label>
							</radio-group>
						</view>
					</view>
				</view>

				<!-- 身份证信息弹出框 -->
				<view class='mask-box' v-if="showIdCartInputBox">
					<view class='tk-container idinputbox'>
						<view class='tk-content'>
							<view class='id-item'>
								<view class='id-item-title'>身份证姓名：</view>
								<input placeholder='必填' cursor-spacing="140" @input='bindinputIdCartName' :value="expressData.form.receiver_identity_name?expressData.form.receiver_identity_name:idCartName"></input>
							</view>
							<view class='id-item'>
								<view class='id-item-title'>身份证号：</view>
								<input placeholder='必填' cursor-spacing="130" @input='bindinputIdCartNum' :value="expressData.form.receiver_identity?expressData.form.receiver_identity:idCartNum"></input>
							</view>
						</view>
						<view class='tk-footer'>
							<view class='tk-btn tk-btn-refuse' @tap='cancelInputIdCart'>取消</view>
							<view class='tk-btn tk-btn-agree' @tap='confirmInputIdCart'>确定</view>
						</view>
					</view>
				</view>
				<!-- 身份证信息弹出框 -->
			</view>
			<!--预约时间-->
			<view v-if='shopinfo.reservation != 0  && (expressData.form.eps_shipper_code == "SF" || expressData.form.eps_shipper_code == "SFM" || expressData.form.eps_shipper_code == "KYE" || expressData.form.eps_shipper_code == "SURE" || expressData.form.eps_shipper_code == "UC" || expressData.form.eps_shipper_code == "ZTO" || expressData.form.eps_shipper_code == "YTO" || expressData.form.eps_shipper_code == "DBL" || expressData.form.eps_shipper_code == "ANE" || expressData.form.eps_shipper_code == "YZPY")'>
				<view class='box-margin ls-title'>预约时间</view>
				<view class='info-else box-margin'>
					<view class="message">
						<picker @change="bindDaysPickerChange" :value="dayIndex" :range="daysArray">
							<view>{{daysArray[dayIndex]}}</view>
						</picker>
						<!-- <time-picker v-if='expressData.form.eps_shipper_code != "KYE"  && expressData.form.eps_shipper_code != "SF" && expressData.form.eps_shipper_code != "SURE" && expressData.form.eps_shipper_code != "SFM"'
						 style="text-align: center" mode="time" class="picker" placeholder='最早上门时间' :dateString.sync='eps_start_date'
						 @onPickerChange="onStartTimePickerChange">
						</time-picker>
						<time-picker v-else style="text-align: center;" mode="time" class="picker" placeholder='上门时间' :dateString.sync='eps_start_date'
						 @onPickerChange="onStartTimePickerChange">
						</time-picker>
						<view v-if='expressData.form.eps_shipper_code != "KYE"  && expressData.form.eps_shipper_code != "SF" && expressData.form.eps_shipper_code != "SURE" && expressData.form.eps_shipper_code != "SFM"'>至</view>
						<time-picker v-if='expressData.form.eps_shipper_code != "KYE"  && expressData.form.eps_shipper_code != "SF" && expressData.form.eps_shipper_code != "SURE" && expressData.form.eps_shipper_code != "SFM"'
						 style="text-align: center" mode="time" class="picker" placeholder='最晚上门时间' :dateString="eps_end_date"
						 @onPickerChange="onEndTimePickerChange">
						</time-picker> -->
						<picker v-if='expressData.form.eps_shipper_code != "KYE"  && expressData.form.eps_shipper_code != "SF" && expressData.form.eps_shipper_code != "SURE" && expressData.form.eps_shipper_code != "SFM"'
						 mode="time" :start='start' @change="onStartTimePickerChange">
							<view style="text-align: center;width: 250rpx;" @click="onstartTime">{{eps_start_date || '最早上门时间'}}</view>
						</picker>
						<picker v-else mode="time" :start='start' @change="onStartTimePickerChange">
							<view style="text-align: center;width: 500rpx;" @click="onstartTime">{{eps_start_date || '上门时间'}}</view>
						</picker>
						<view v-if='expressData.form.eps_shipper_code != "KYE" && expressData.form.eps_shipper_code != "SF" && expressData.form.eps_shipper_code != "SURE" && expressData.form.eps_shipper_code != "SFM"'>至</view>
						<picker v-if='expressData.form.eps_shipper_code != "KYE" && expressData.form.eps_shipper_code != "SF" && expressData.form.eps_shipper_code != "SURE" && expressData.form.eps_shipper_code != "SFM"'
						 mode="time" :start='start' @change="onEndTimePickerChange">
							<view style="text-align: center;width: 250rpx;" @click="onstartTime">{{eps_end_date || '最晚上门时间'}}</view>
						</picker>
					</view>
				</view>
			</view>

			<!--非必填项-->
			<view class='box-margin ls-title'>非必填项</view>
			<view class='info-else box-margin'>
				<!--留言-->
				<view class="message" v-if="!expressData.message_hidden">
					<view class='message-title'>留言</view>
					<input @input="inputRemark" cursor-spacing='50' maxlength="90" placeholder="填写包裹备注信息" :value="expressData.form.eps_remark"
					 placeholder-style="color:#bbb;"></input>
				</view>
				<!--留言-->
			</view>
			<!--非必填项-->
			<!--预估运费-->
			<view v-if="shopinfo.logistic_setting != 0" style="width: 100%;">
				<view class='box-margin ls-title'>预估运费(仅供参考)</view>
				<view class='info-else box-margin'>
					<view style='height:50rpx;margin-bottom:20rpx;'>
						<view class="concise-cell-full" style="justify-content:space-between">
							<view>运费</view>
							<view>{{expressData.form.cost}}</view>
						</view>
					</view>
				</view>
				<!-- <view style="margin-bottom:150rpx;margin-left:10rpx;flex-direction:row;display: flex;" class="ls-title">
					<view>当前最低价格为</view>
					<view style="color:#2882D8">{{expressData.form.eps_name}}</view>
					<view style="color:#2882D8">({{expressData.form.site}}、{{expressData.form.pay_type_name}}、{{expressData.form.eps_type_name}})</view>
				</view> -->
			</view>
			<!--预估运费-->
			<!--底部菜单-->
			<view class='bottom'>
				<view class='bottom-operate'>
					<view class='goHome' @click="goStoreInfo()">
						<view class='home-icon'>
							<image src='/static/images/toolbar_icon01.png'></image>
						</view>
						<view class='home-title'>首页</view>
					</view>
					<button class="newsubmit" @tap="submitInfo">提交</button>
					<view class='goSearch' @click="goCheckExpress()">
						<view class='search-icon'>
							<image src='/static/images/toolbar_icon03.png'></image>
						</view>
						<view class='search-title'>查包裹</view>
					</view>
				</view>
			</view>
			<view style="height: 130rpx;"></view>
		</scroll-view>
		<!--提交下单核对信息弹出框-->
		<view class="shade" v-if="expressData.showShade" @tap="noMore"></view>
		<view class='confirm' v-if="expressData.form.confirm_box">
			<view class='confirm-box'>
				<view class='c_title'>
					<text class='c_title_icon'>&#xe608;</text>请核对信息</view>
				<view class='c_content'>
					<view class='list'>
						<view class='item_name'>收件人：</view>
						<view class='item_text'>
							<view class='item_name_tel'>
								<view class='item_name'>{{receiverinfo.receiver_name}}</view>
								<view class='item_tel'>{{receiverinfo.receiver_phone}}
									<view v-if="receiverinfo.receiver_tel">{{receiverinfo.receiver_tel}}</view>
								</view>
							</view>
							<text class='item_address' v-if="receiverinfo.receiver_company != ''">{{receiverinfo.receiver_company}}</text>
							<view class='item_address'>
								<view>{{receiverinfo.receiver_province + ' ' + receiverinfo.receiver_city + ' ' + receiverinfo.receiver_area + ' ' + receiverinfo.receiver_address}}</view>
							</view>
						</view>
					</view>
					<view class='list sender'>
						<view class='item_name'>寄件人：</view>
						<view class='item_text'>
							<view class='item_name_tel'>
								<view class='item_name'>{{senderinfo.sender_name}}</view>
								<view class='item_tel'>{{senderinfo.sender_phone}}
									<view v-if="senderinfo.sender_tel">{{senderinfo.sender_tel}}</view>
								</view>
							</view>
							<view class='item_address' v-if="senderinfo.sender_company != ''">{{senderinfo.sender_company}}</view>
							<view class='item_address'>
								<view>{{senderinfo.sender_province + ' ' + senderinfo.sender_city + ' ' + senderinfo.sender_area + '' + senderinfo.sender_address}}</view>
							</view>
						</view>
					</view>
					<view class='list' v-if="vermode != 5">
						<view class='item_name'>包裹类型：</view>
						<view class='item_text'>{{expressData.expressArray[expressData.expressIndex] || '无'}}</view>
					</view>
					<view class='list' v-if="vermode == 5">
						<view class='item_name'>保单类型：</view>
						<view class='item_text'>{{expressData.displayValue}}</view>
					</view>
					<view class='list' v-if="!(vermode ==2 || vermode == 5)">
						<view class='item_name'>{{expressData.express[expressData.expressIndex].eps_name=='EMS'?'内件:':'物品类型：'}}</view>
						<view class='item_text'>{{expressData.Index==5?expressData.othergoodsType: expressData.goodsType[expressData.Index].value}}</view>
					</view>
					<view class='list' v-if="vermode == 5">
						<view class='item_name'>保单金额：</view>
						<view class='item_text'>{{expressData.form.warranty_cost}} 元</view>
					</view>
					<view class='list' v-if="(expressData.form.isPinkage || vermode == 2 || expressData.form.eps_cost_model == 3)">
						<view class='item_name'>重量：</view>
						<view class='item_text'>{{expressData.form.eps_weight}} KG</view>
					</view>
					<view class='list' v-if="expressData.form.isPinkage">
						<view class='item_name'>运费：</view>
						<view class='item_text'>{{expressData.form.eps_actual_cost}} 元</view>
					</view>
					<view class='list' v-if="!(vermode == 1 || vermode == 2 || vermode == 5)">
						<view class='item_name'>付款方式：</view>
						<view class='item_text'>{{expressData.payTypeArray[expressData.payTypeIndex] || '无'}}</view>
					</view>
					<view class='list' v-if="vermode == 5">
						<view class='item_name'>车 牌 号：</view>
						<view class='item_text'>{{expressData.form.car_id}}</view>
					</view>
					<view class='list' v-if="vermode == 4">
						<view class='item_name'>身份证：</view>
						<view class='item_text'>{{expressData.form.receiver_identity_name}}({{expressData.form.receiver_identity}})</view>
					</view>
				</view>
				<view class='btn_box'>
					<button class='c_btn' type='default' @tap='orderCancel'>取消</button>
					<button class='c_btn' style='background-color:#3c9afd !important;' type='primary' @tap='orderConfirm'>确认</button>
				</view>
			</view>
		</view>

		<!--下单成功、失败弹出框-->
		<view class='bannerBg' v-if="hideBanner">
			<view class='bannerWrap'>
				<view class="banner_view" v-if="bannerList.banner.length != 0" @click="goBanner(bannerList)">
					<image class="banner_img" :src='bannerList.banner[0].value'></image>
				</view>
				<view class='banner_title'>{{banner_title}}</view>
				<view v-if="banner_success  && (wxscene == 1011 || wxscene == 1047)" class='showaccaout' :style="bannerList.banner.length != 0 ? 'height: 150rpx;':''">
					<image class='account-title' mode='aspectFit' src='/static/images/biaoti.png' :style="bannerList.banner.length != 0 ? 'height: 150rpx;':''"></image>
					<!--微信公众号关注组件-->
					<!--  #ifdef MP-WEIXIN -->
					<view class='account-wrapper' v-if='bannerList.banner.length == 0'>
						<official-account></official-account>
						<view class='account-btn-icon'>
							<image class='account-btn-icon-img' src='/static/images/biaoti.png' mode='aspectFit'></image>
						</view>
					</view>
					<!--  #endif -->
					<!--微信公众号关注组件-->
				</view>
				<image v-else-if="banner_success" src='/static/images/banner.png' class='banner_image' :style="bannerList.banner.length != 0 ? 'height: 160rpx;width: 160rpx;margin-bottom:10px;margin-top:14px;':''"></image>
				<image v-else src='/static/images/banner2.png' class='banner_image' :style="bannerList.banner.length != 0 ? 'height: 160rpx;width: 160rpx;margin-bottom:10px;margin-top:14px;':''"></image>
				<button v-if="shopinfo.print_enable == 3 && banner_success " class="c_btn1" @tap='scan_print'>
					扫码打印快递单
				</button>
				<view class='banner_msg' v-if="!banner_success">{{banner_msg}}</view>
				<view class='bannerDelete' @tap='hidebanner'>&#xe6c6;</view>
			</view>
		</view>



	</view>
</template>

<script>
	import normalMode from '../../compomets/normalMode/normalMode.vue'; //正常模式
	import freeFreightMode from '../../compomets/freeFreightMode/freeFreightMode.vue'; //包邮模式
	import conciseMode from '../../compomets/conciseMode/conciseMode.vue'; //简洁模式
	import companyMode from '../../compomets/companyMode/companyMode.vue'; //企业模式
	import governmentMode from '../../compomets/governmentMode/governmentMode.vue'; //政务模式
	import policyMode from '../../compomets/policyMode/policyMode.vue'; //保单模式
	import timePicker from '../../compomets/timePicker/timePicker.vue'; //时间选择器(时分秒)
	import lxcCount from '../../components/lxc-count.vue';
	import minPopup from '../../components/min-popup.vue';
	import Http from '../../static/utils/http.js';
	export default {
		components: {
			normalMode,
			freeFreightMode,
			conciseMode,
			companyMode,
			governmentMode,
			policyMode,
			timePicker,
			lxcCount,
			minPopup
		},
		onShow: function(option) {
			// 处理智选物流弹窗,及内容
			let self = this;
			let r = uni.getStorageSync('receiveInfo')
			let againOrder = uni.getStorageSync('againOrder'); //是否再来一单
			console.log(556, this.ls)

			if (r || (againOrder == 1)) {
				this.styleNone = ''; //可点击
			}
			this.receiverinfo1.receiver_mobile = r.receiver_phone;
			this.receiverinfo1.receiver_name = r.receiver_name;
			this.receiverinfo1.receiver_tel = r.receiver_tel;
			this.receiverinfo1.receiver_province_name = r.receiver_province;
			this.receiverinfo1.receiver_city_name = r.receiver_city;
			this.receiverinfo1.receiver_exp_area_name = r.receiver_area;
			this.receiverinfo1.receiver_address = r.receiver_address;
			this.receiverinfo1.receiver_company = r.receiver_company;
			uni.removeStorageSync('expresspx');
			if (r.receiver_name != '' && r.receiver_name != undefined) {
				console.log('初始重量', this.expressData.form.eps_weight)
				this.show_pop = true
				console.log('没有赋值', this.eps_weight_yg)
				if(this.expressData.form.eps_weight == 0){
					this.eps_weight_yg = 1
				}else{
					this.eps_weight_yg = this.expressData.form.eps_weight
				}

				console.log('有赋值', this.eps_weight_yg)
				this.weigthChange(this.eps_weight_yg);
			}
			this.checkVersion()
			//#ifdef MP-WEIXIN || MP-ALIPAY
			//先获取用户信息再获取商铺信息
			this.getUser();
			//#endif
			//#ifdef H5
			//公众号授权获取code
			//快递猫web分享寄件助手H5设置 打包时在h5的manifest.json配置中进行配置运行的路径/h5_send/
			var url = window.location.origin
			uni.setStorageSync('domain', url);
			this.getWxCode();
			//企业微信端寄件助手H5设置 打包时在h5的manifest.json配置中进行配置运行的路径/h5_send_work/
			// let openId = window.location.href.indexOf('openid=') === -1;
			// if (openId){
			// 	return;
			// } else {
			// 	let openid = window.location.href.split('openid=')[1].split('&')[0];
			// 	uni.setStorageSync('openid', openid);
			// }
			// if(window.location.href.indexOf('state=') === -1){
			//     return
			// } else {
			// 	let state = window.location.href.split('state=')[1].split('#')[0];
			// 	uni.setStorageSync('scene', state)	
			// }
			// if (uni.getStorageSync('scene')){
			// 	this.getP_uuid();
			// } else{
			// 	uni.showModal({
			// 		title: '授权提示',
			// 		content: '您还没授权，请联系客服0592-5735632',
			// 		success: function (res) {
			// 			if (res.confirm) {
			// 				console.log('用户点击确定');
			// 			} else if (res.cancel) {
			// 				console.log('用户点击取消');
			// 			}
			// 		}
			// 	});
			// 	return
			// }
			//企业微信端寄件助手H5设置
			//#endif
			if (this.once) {
				//设置初始化参数
				this.setFormData();
			}
			// uni.setStorageSync('scene', '2e2e0aac9c07eaae5bde2b5218798d1e');//测试站账号
		},
		onLoad: function(option) {

			if (option.receiver_name) {
				this.receiverinfo.receiver_name = option.receiver_name
				this.receiverinfo.receiver_phone = option.receiver_mobile
				this.receiverinfo.receiver_province = option.receiver_province
				this.receiverinfo.receiver_city = option.receiver_city
				this.receiverinfo.receiver_area = option.receiver_area
				this.receiverinfo.receiver_address = option.receiver_address
				this.expressData.form.warranty_cost = ''
				this.expressData.form.car_id = ''
				//添加收件人
				var openid = uni.getStorageSync('openid');
				Http.post('wxa_address', {
					type: 3,
					wc_openid: openid,
					name: option.receiver_name,
					phone: option.receiver_mobile,
					other_phone: '',
					company: '',
					province: option.receiver_province,
					city: option.receiver_city,
					area: option.receiver_area,
					address: option.receiver_address,
					'openid': uni.getStorageSync('openid')
				}).then((res) => {
					console.log('添加成功')

				});
			}
			this.wxscene = uni.getStorageSync('wxscene')



			//先判断是不是扫码进来
			//旧的二维码识别填入
			if (option.scene) {
				uni.setStorageSync('scene', option.scene); //扫码进来的参数
			}
			//#ifdef MP-WEIXIN
			if (option.q) {
				var url = decodeURIComponent(option.q);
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
						console.log('sign');
						uni.setStorageSync('scene', queryInfo['sign']); //扫码进来的参数
					} else {
						uni.setStorageSync('scene', '1');
					}
				}
			}
			//#endif
			//#ifdef MP-ALIPAY
			console.log('qrCode:', option.query.qrCode);
			if (option.query.qrCode) {
				var obj = {};
				var url = decodeURIComponent(obj.query.qrCode);
				var start = url.indexOf("?") + 1;
				var str = url.substr(start);
				var arr = str.split("&");
				for (var i = 0; i < arr.length; i++) {
					var arr2 = arr[i].split("=");
					obj[arr2[0]] = arr2[1];
				}
				let sign = obj['sign'];
				uni.setStorageSync('scene', sign); //扫码进来的参数
			} else {
				uni.removeStorageSync('scene')
			}
			//#endif
			var wxscene = uni.getStorageSync('wxscene');
			var scene = uni.getStorageSync('scene');
			if (wxscene != '' && wxscene != null) {
				//更新本地scene场景值
				uni.setStorageSync('scene', scene)
			}
			// this.getDomainSync();
		},
		onHide: function() {
			console.log('App Hide')
		},
		onShareAppMessage: function(res) {
			return {
				title: '分享收件人信息',
				path: '/pages/shareReceiver/shareReceiver',
				success: function(res) {
					// 转发成功
					console.log('success');
				},
				fail: function(res) {
					// 转发失败
					console.log('fail');
				}
			}
		},
		data() {
			return {
				styleNone: uni.getStorageSync('ls') == '1' ? 'opacity: 0.5; pointer-events: none;' : '',
				wxscene: '',
				showIdCartInputBox: false, //是否显示身份证信息弹出框
				idCartName: '', //身份证姓名
				idCartNum: '', //身份证号码
				something: '出现错误',
				disSubmit: false,
				submitText: '提交',
				saomaMessage: '您未扫描二维码', //扫码提示
				hideBanner: false, //是否显示下单成功、失败弹出框
				banner_title: '下单成功',
				banner_msg: '正在打印中请稍后',
				banner_success: true, //下单成功、失败
				officialAccount: false,
				print_scan_img: '', //打印二维码图片地址
				doShow: false,
				once: false,
				vermode: 0, //0：正常模式 1：包邮模式 2：简洁模式  3：企业模式 4：政务模式 5：保单模式
				shopinfo: {
					logo_url: '', //店铺logo图片
					site_name: '', //店铺名		
					site_tel: '', //店铺联系电话		
					province: '', //店铺地址-省
					city: '', //店铺地址-市
					area: '', //店铺地址-区/县
					address: '', //店铺地址-详细地址														
					ordersite_name: "", //下单点是否被禁用
					autofill: 0, //寄件人是否自动填充 默认 0 ，1是填充
					lock_sender: '0', //是否锁定寄件人
					lock_co_name: 0,
					insure_setting: 1, //是否显示保价
					extra_setting: 1, //是否显示额外费用
					return_setting: 1, //是否显示签回单
					logistic_setting: 0, //是否显示预估运费
					reservation: 1, //是否显示预约取件
					co_name_setting: '',
					authenticationInfo: '未认证',
					authenticationState: 0, //实名认证状态 0：未认证 3：已认证 -1：未通过
					print_enable: 0, //提交打印方式
				},
				receiverinfo: {
					receiver_name: '', //收件人名字
					receiver_phone: '', //收件人手机
					receiver_tel: '', //收件人固话
					receiver_province: '', //收件人地址-省
					receiver_city: '', //收件人-市
					receiver_area: '', //收件人-区/县
					receiver_address: '', //收件人-详细地址
					receiver_company: '', //收件人-公司				
				},
				senderinfo: {
					sender_name: '', //寄件人名字
					sender_phone: '', //寄件人手机
					sender_tel: '', //寄件人固话	
					sender_province: '', //寄件人地址-省
					sender_city: '', //寄件人-市		
					sender_area: '', //寄件人-区/县																						
					sender_address: '', //寄件人-详细地址
					sender_company: '', //寄件人-公司	
				},
				expressData: {
					// #ifdef H5
					isInit: false,
					// #endif
					expressArray: [], //快递公司列表
					expressIndex: 0,
					express: [],
					payTypeArray: [], //支付方式列表
					payTypeIndex: 0,
					payType: [],
					expTypeArray: [], //更多业务类型
					expType: [],
					expTypeIndex: 0,
					policyArray: [], //保单类型
					epsstartdateArray: [], //最早时间
					epsenddateArray: [], //最晚时间
					selectPayType: false,
					showMonthCode: false,
					message_hidden: false, //是否显示留言输入框
					eps_month_code: '',
					Index: 0,
					chooseIndex: 0,
					showModalStatus: false, //是否显示物品类型选择弹出框
					showPolicyModal: false, //是否显示保单类型选择弹出框
					displayValue: '请选择',
					goodsType: [{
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
					],
					othergoodsType: '其他', //选择’其他‘物品类型时候，物品类型的值，最终提交值
					othergoodsType1: '其他', //选择’其他‘物品类型时候的备用
					selectExp: false,
					selectExpType: false,
					showMoreInfo: false,
					shade: false,
					showShade: false,
					form: {
						config_id: '', //配置ID
						cid: '', //快递ID
						eps_month_code: '', //月份编号
						eps_shipper_code: '', //快递公司代号
						eps_exp_type: '',
						insured_value: '', //保价
						eps_weight: '', //重量
						extra_fee: '', //额外费用
						eps_volume: '', //体积
						eps_need_return: '', //签回单
						isChecked: false, //签回单开关按钮
						eps_remark: '', //留言
						cost: '', //预估运费
						eps_name: '', //快递公司
						site: '', //网点
						eps_start_date: '', //预约取件开始时间
						eps_end_date: '', //预约取件结束时间
						pay_type_name: '', //支付方式
						eps_type_name: '', //物品类型
						eps_actual_cost: '', //运费
						receiver_identity_name: '', //身份证姓名
						receiver_identity: '', //身份证号码
						warranty_cost: '', //保单金额
						car_id: '', //保单-车牌号
						eps_cost_model: 0,
						isPinkage: false, //是否包邮
						confirm_box: false,
					},
				},
				bannerList: { //广告信息
					app_id: '', //跳转小程序ID
					banner: [], //广告图片地址
					id: '', //ID
					type: '', // 0：跳转小程序 1：跳转网页
					url: '' //跳转地址
				},
				daysArray: ['今天', '明天', '后天'],
				dayIndex: 0,
				dayTime: '',
				eps_start_date: '', //最早上门时间
				eps_end_date: '', //最晚上门时间
				start: '',
				end: '',
				show_pop: false,
				show_pop_printer: false,
				multitude: 1,
				mydata: [{
					name: '111',
					num: 1
				}],
				eps_quantity: 1,//包裹数量
				eps_weight_yg: 1, //预估重量
				receiverBatchNum: 1, //下单数量
				items: [{
						value: '1',
						name: '全部打印'
					},
					{
						value: '2',
						name: '只打母单',
						// checked: 'true'
					}
				],
				cur: 0,
				receiverinfo1: {
					receiver_name: '', //收件人名字
					receiver_mobile: '', //收件人手机
					receiver_tel: '', //收件人固话
					receiver_province_name: '', //收件人地址-省
					receiver_city_name: '', //收件人-市
					receiver_exp_area_name: '', //收件人-区/县
					receiver_address: '', //收件人-详细地址
					receiver_company: '暂无', //收件人-公司				
				},
				edition: '',
				current: 1,
				sub_print: 1,
				printer_sn: '',
				printer_list: [],
				zxExpresslist: [],
				logo: '',
				ls: '',
				// wxappid:'wx7c3ef916d99b06be',//测试快递猫公众号ID
				wxappid: 'wx0eeca848265f6a66', //正式快递猫公众号ID
			}
		},
		//定义过滤器
		filters: {
			printerFormat(array) {
				/// 将字符串转化成数组
				let arrBox = [...array];
				// 2.将数组中的4-7位变成*
				var str = '';
				//map() 方法返回一个新数组,数组中的元素为原始数组元素调用函数处理后的值
				arrBox.map((res, index) => {
					if (index > 3 && index < 8) {
						str += '*';
						// return '*';
					} else {
						str += res;
						// return res;
					}
				});
				return str;
			}
		},
		created() {

		},
		methods: {

			//#ifdef H5
			//获取code
			getWxCode() {
				let isQuery = window.location.href.indexOf('code=') === -1;
				if (isQuery) {
					if (window.location.href.indexOf('state=') === -1) {
						return;
					}
					let state = window.location.href.split('state=')[1].split('#')[0];
					console.log(state)
					uni.setStorageSync('scene', state)
					let redirect_uri = encodeURIComponent(`${location.origin}/h5_send/`);
					window.location.href =
						`https://open.weixin.qq.com/connect/oauth2/authorize?appid=${this.wxappid}&redirect_uri=${redirect_uri}&response_type=code&scope=snsapi_userinfo&#wechat_redirect`;
				}
				//如果带code参数则说明带code返回
				else {
					let code = window.location.href.split('code=')[1].split('&')[0];
					Http.post('pa_wechatenterance', {
						entrancecode: '2001',
						code: code,
					}).then((res) => {
						if (res.data.success) {
							if (res.data.data.openid) {
								uni.setStorageSync('openid', res.data.data.openid);
							}
							this.getP_uuid();
						} else {
							uni.showModal({
								title: '提示',
								content: res.data.message,
							})
						}
					});
				}
			},
			//#endif	
			//跳转到首页
			goStoreInfo() {
				//#ifdef H5
				uni.setStorageSync('defaultSender', 1)
				//#endif
				uni.redirectTo({
					url: '../storeInfo/storeInfo'
				});
			},
			// 关闭事件
			close() {
				this.show_pop = false
			},
			close_printer() {

				this.show_pop_printer = false
			},
			// 打开事件             

			showPop() {
				this.show_pop = true
				
			},
			showPop_printer() {
				this.show_pop_printer = true
			},
			//包裹数量
			handleCountClick(val, index) {
				console.log(val, index);
				this.mydata[index]['num'] = val;
				this.eps_quantity = val;
			},
			//下单数量
			handleCountClickBatchNum(val, index) {
				console.log(val, index);
				this.mydata[index]['num'] = val;
				this.receiverBatchNum = val;
			},
			
			//去除价格汉字
			RemoveChinese(strValue) {
			    if(strValue!= null && strValue != ""){  
			        var reg = /[^0-9]/ig;   
			       return strValue.replace(reg, "");   
			    }  
			    else  
			        return "";  
			},
			//预估重量
			weigthChange(e) {
				let root = this
				this.eps_weight_yg = e
				// console.log('预估重量');
				// console.log('e', e);
				// console.log('eps_weight_yg', this.eps_weight_yg);
				Http.get('wxa_eps', {
					province: this.receiverinfo1.receiver_province_name,
					city: this.receiverinfo1.receiver_city_name,
					area: this.receiverinfo1.receiver_exp_area_name,
					weight: e
				}).then(
					(res) => {
						uni.hideLoading();
						
						//快递排序
					console.log('排序-----')
						          if (!uni.getStorageSync('expresspx')) {
						            //排序常用
									root.current = 0;
						            res.data.data.sort(function (a, b) {
						              let value1 = a.isdefault,
						                value2 = b.isdefault;
										if(value1 === value2){
											let value3 = root.RemoveChinese(a.cost),
												value4 = root.RemoveChinese(b.cost);
												console.log(value3 - value4)
												
												if (value3 === value4) {
												  // 月结排序
												  return b.pay_type - a.pay_type;
													console.log('排序月结')
												}
												 return value3 - value4;
											}
						              return value2 - value1;
						            });
						            uni.setStorageSync('expresspx', 1)
						          } else {
						            //排序月结账号
									root.current = -1;
						            res.data.data.sort(function (a, b) {
						              let value3 = root.RemoveChinese(a.cost),
										  value4 = root.RemoveChinese(b.cost);
										  console.log(value3 - value4)
										
						              //价格相同 
						
						              if (value3 === value4) {
						                // 月结排序
						                return b.pay_type - a.pay_type;
										console.log('排序月结')
						              }
						
						              return value3 - value4;
						
						            });
						          }
						
						this.zxExpresslist = res.data.data
						uni.setStorageSync('expresslist', res.data.data);
						// console.log(678, uni.getStorageSync('expresslist'))
						console.log('this.zxExpresslist--修改', this.zxExpresslist)
						// for (var i = 0; i < this.zxExpresslist.length; i++) {

						// 	// this.zxExpresslist[i].extra_fee = 
						// 	let x = this.zxExpresslist[i].extra_fee 
						// 		console.log(234,this.zxExpresslist[i].extra_fee)

						// }
						//判断快递logo
						this.zxExpresslist.forEach(function(item, a, e) {
							// console.log(236, item, a, e)
							if (item.shipper_code == 'DBL') {
								e[a].imgUrl = require('../../static/images/logo/logo_db.png');
							} else if (item.shipper_code == 'HTKY') {
								e[a].imgUrl = require('../../static/images/logo/logo_bs.png');
							} else if (item.shipper_code == 'JD') {
								e[a].imgUrl = require('../../static/images/logo/logo_jd.png');
							} else if (item.shipper_code == 'KYE') {
								e[a].imgUrl = require('../../static/images/logo/logo_ky.png');
							} else if (item.shipper_code == 'SF') {
								e[a].imgUrl = require('../../static/images/logo/logo_sf.png');
							} else if (item.shipper_code == 'SFM') {
								e[a].imgUrl = require('../../static/images/logo/logo_sf.png');
							} else if (item.shipper_code == 'STO') {
								e[a].imgUrl = require('../../static/images/logo/logo_st.png');
							} else if (item.shipper_code == 'YD') {
								e[a].imgUrl = require('../../static/images/logo/logo_yd.png');
							} else if (item.shipper_code == 'YTO') {
								e[a].imgUrl = require('../../static/images/logo/logo_yt.png');
							} else if (item.shipper_code == 'ZTO') {
								e[a].imgUrl = require('../../static/images/logo/logo_zt.png');
							} else if (item.shipper_code == 'ZTOKY') {
								e[a].imgUrl = require('../../static/images/logo/logo_zt.png');
							} else if (item.shipper_code == 'UC') {
								e[a].imgUrl = require('../../static/images/logo/logo_ys.png');
							} else if (item.shipper_code == 'FAST') {
								e[a].imgUrl = require('../../static/images/logo/logo_kj.png');
							} else if (item.shipper_code == 'YFSD') {
								e[a].imgUrl = require('../../static/images/logo/logo_yf.png');
							} else if (item.shipper_code == 'ZJS') {
								e[a].imgUrl = require('../../static/images/logo/logo_zjs.png');
							} else if (item.shipper_code == 'GTO') {
								e[a].imgUrl = require('../../static/images/logo/logo_gt.png');
							} else if (item.shipper_code == 'KYE') {
								e[a].imgUrl = require('../../static/images/logo/logo_ky.png');
							} else if (item.shipper_code == 'ANKY') {
								e[a].imgUrl = require('../../static/images/logo/logo_an.png');
							} else if (item.shipper_code == 'YZPY') {
								e[a].imgUrl = require('../../static/images/logo/logo_yz.png');
							} else if (item.shipper_code == 'EMS') {
								e[a].imgUrl = require('../../static/images/logo/logo_ems.png');
							} else if (item.shipper_code == 'HHTT') {
								e[a].imgUrl = require('../../static/images/logo/logo_tt.png');
							} else if (item.shipper_code == 'HOAU') {
								e[a].imgUrl = require('../../static/images/logo/logo_tdhy.png');
							} else if (item.shipper_code == 'JTSD') {
								e[a].imgUrl = require('../../static/images/logo/logo_jt.png');
							} else if (item.shipper_code == 'PJ') {
								e[a].imgUrl = require('../../static/images/logo/logo_pj.png');
							} else if (item.shipper_code == 'SURE') {
								e[a].imgUrl = require('../../static/images/logo/logo_se.png');
							} else if (item.shipper_code == 'OTP') {
								e[a].imgUrl = require('../../static/images/logo/logo_cnd.png');
							} else {
								e[a].imgUrl = '';
							}
							
							
						})
						
							
						
					}
				)

			},
			radioChangePrint: function(e) {
				this.sub_print = e.target.value; //全部打印、只打母单
				console.log('this.sub_print', this.sub_print)
				for (let i = 0; i < this.items.length; i++) {
					if (this.items[i].value === e.target.value) {
						this.cur = i;
						break;
					}
				}
			},
			// 智选radioChangeExpress
			radioChangeExpress: function(e) {
				// this.eps_shipper_code = e.target.value;
				for (let i = 0; i < this.zxExpresslist.length; i++) {
					if (this.zxExpresslist[i].id === e.target.value) {
						this.current = i;
						console.log('iiiiiii', i)
						console.log('ii', this.zxExpresslist[i])
						break;
					}
				}
			},
			// 智选物流确认
			goIntelligentS() {
				this.close()
				this.handleExpressChangeYg({
					detail: {
						value: this.current,

					}
				})
			},
			//提交下单核对信息
			submitInfo() {
				let form = this.expressData.form;
				let root = this;
				if (root.expressData.done) return false;
				if (form.eps_shipper_code != 'STO' && form.eps_pay_type != 3) {
					form.eps_month_code = ''
				}
				if (form.eps_shipper_code == 'STO' && form.eps_pay_type != 3) {
					form.eps_month_code = 0
				}
				//寄件人信息为空判断
				if (root.senderinfo.sender_name == '' || root.senderinfo.sender_name == null) {
					uni.showModal({
						title: '提示',
						showCancel: false,
						content: '请先录入寄件人信息~',
						success: function(res) {
							if (res.confirm) {
								return false;
							}
						}
					})
					return false;
				}
				//收件人信息为空判断
				if (root.receiverinfo.receiver_name == '' || root.receiverinfo.receiver_name == null) {
					uni.showModal({
						title: '提示',
						showCancel: false,
						content: '请先录入收件人信息~'
					})
					return false;
				}
				//保价金额需是大于0的正整数判断
				var regNumber = /^[1-9]\d*$/;
				if (form.eps_shipper_code == "HOAU" && (!regNumber.test(form.insured_value))) {
					uni.showModal({
						title: '提示',
						showCancel: false,
						content: '保价金额需是大于0的正整数'
					})
					return false;
				}
				//重量需大于等于1判断
				if (form.eps_shipper_code == "ANKY" && (form.eps_weight == '' || parseInt(form.eps_weight) < 1)) {
					uni.showModal({
						title: '提示',
						showCancel: false,
						content: '重量需大于等于1'
					})
					return false;
				}
				//体积需大于等于0.01，最多保留2位小数判断
				var reg = /^(?!0+$)(?!0*\.0*$)\d{1,8}(\.\d{1,2})?$/
				if (form.eps_shipper_code == "ANKY" && (!reg.test(form.eps_volume))) {
					uni.showModal({
						title: '提示',
						showCancel: false,
						content: '体积需大于等于0.01，最多保留2位小数'
					})
					return false;
				}
				//保单类型信息判断
				if (root.vermode == 5) {
					//选择保单类型不为空
					if ((root.receiverinfo.receiver_name != '' || root.receiverinfo.receiver_name != null) && root.expressData.displayValue ==
						'请选择') {
						uni.showModal({
							title: '提示',
							showCancel: false,
							content: '请选择保单类型'
						})
						return false;
					}
					//保单金额大于等于0
					if ((root.receiverinfo.receiver_name != '' || root.receiverinfo.receiver_name != null) && parseInt(form.warranty_cost) <
						0) {
						uni.showModal({
							title: '提示',
							showCancel: false,
							content: '保单金额要大于等于0'
						})
						return false;
					}
					//车牌号正则判断
					var format =
						/^(([京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z](([0-9]{5}[DF])|([DF]([A-HJ-NP-Z0-9])[0-9]{4})))|([京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳使领]))$/;
					if ((form.receiver_name != '' || form.receiver_name != null) && !format.test(form.car_id)) {
						uni.showModal({
							title: '提示',
							showCancel: false,
							content: '请输入正确的车牌号'
						})
						return false;
					}
				}
				//快递公司选择判断
				if (form.eps_shipper_code == '' || form.eps_shipper_code == null) {
					this.showSomething('请先选择快递~');
					root.selectExp = true
					return false
				} else {
					root.selectExp = false
				}
				if (form.eps_exp_type == '' || form.eps_exp_type == null) {
					root.selectExpType = true
					return false
				} else {
					root.selectExpType = false
				}

				if (root.vermode == '4' &&
					!root.expressData.form.receiver_identity &&
					!root.expressData.form.receiver_identity_name) {
					uni.showModal({
						title: '提示',
						showCancel: false,
						content: '请录入真实的姓名和身份证号码',
						success: function(res) {}
					})
					return;
				}

				if (form.eps_pay_type == '' || form.eps_pay_type == null) {
					root.selectPayType = true
					return false
				} else {
					root.selectPayType = false
				}
				if (root.expressData.form.isPinkage) {
					if (root.expressData.form.eps_actual_cost == '' || root.expressData.form.eps_actual_cost == 0) {
						uni.showModal({
							title: '提示',
							showCancel: false,
							content: '请输入运费'
						})
						return false;
					}
				}
				root.expressData.showShade = true
				root.expressData.form.confirm_box = true
			},
			//跳转到未/已实名认证
			goAuthenticate() {
				var root = this;
				if (root.shopinfo.authenticationState == 3) {
					uni.navigateTo({
						url: '/pages/authentication-info/authentication-info',
					})
				} else {
					uni.navigateTo({
						url: '/pages/authentication-before/authentication-before',
					})
				}
			},
			//跳转到查包裹
			goCheckExpress() {
				//#ifdef H5
				uni.setStorageSync('defaultSender', 1)
				//#endif
				uni.redirectTo({
					url: '../checkExpress/checkExpress'
				});
			},
			//跳转到设置收件人信息
			goInputReceiver() {
				//#ifdef H5
				uni.setStorageSync('defaultSender', 0)
				//#endif
				var root = this;
				uni.setStorageSync('receiveInfoNow', {
					'receiver_address': root.receiverinfo.receiver_address == null ? '' : root.receiverinfo.receiver_address,
					'receiver_city': root.receiverinfo.receiver_city == null ? '' : root.receiverinfo.receiver_city,
					'receiver_area': root.receiverinfo.receiver_area == null ? '' : root.receiverinfo.receiver_area,
					'receiver_phone': root.receiverinfo.receiver_phone == null ? '' : root.receiverinfo.receiver_phone,
					'receiver_tel': root.receiverinfo.receiver_tel == null ? '' : root.receiverinfo.receiver_tel,
					'receiver_name': root.receiverinfo.receiver_name == null ? '' : root.receiverinfo.receiver_name,
					'receiver_company': root.receiverinfo.receiver_company == null ? '' : root.receiverinfo.receiver_company,
					'receiver_province': root.receiverinfo.receiver_province == null ? '' : root.receiverinfo.receiver_province,
				});
				uni.navigateTo({
					url: '../inputReceiver/inputReceiver'
				});
			},
			//跳转到选择收件人
			goReceiverList() {
				//#ifdef H5
				uni.setStorageSync('defaultSender', 0)
				//#endif
				uni.navigateTo({
					url: '../receiverList/receiverList'
				});
			},
			//跳转到分享收件人信息页面
			goShareReceiver() {
				uni.navigateTo({
					url: '../shareReceiver/shareReceiver'
				})
			},
			// 跳转到设置寄件人信息
			goInputSender() {
				//#ifdef H5
				uni.setStorageSync('defaultSender', 0)
				//#endif
				var root = this;
				uni.setStorageSync('senderInfoNow', {
					'sender_address': root.senderinfo.sender_address == null ? '' : root.senderinfo.sender_address,
					'sender_city': root.senderinfo.sender_city == null ? '' : root.senderinfo.sender_city,
					'sender_area': root.senderinfo.sender_area == null ? '' : root.senderinfo.sender_area,
					'sender_phone': root.senderinfo.sender_phone == null ? '' : root.senderinfo.sender_phone,
					'sender_tel': root.senderinfo.sender_tel == null ? '' : root.senderinfo.sender_tel,
					'sender_name': root.senderinfo.sender_name == null ? '' : root.senderinfo.sender_name,
					'sender_company': root.senderinfo.sender_company == null ? '' : root.senderinfo.sender_company,
					'sender_province': root.senderinfo.sender_province == null ? '' : root.senderinfo.sender_province,
					'lock_co_name': root.shopinfo.lock_co_name == null ? '' : root.shopinfo.lock_co_name,
					'co_name_setting': root.shopinfo.co_name_setting == null ? '' : root.shopinfo.co_name_setting,
				});
				uni.navigateTo({
					url: '../inputSender/inputSender'
				});
			},
			//跳转到选择寄件人
			goSenderList() {
				//#ifdef H5
				uni.setStorageSync('defaultSender', 0)
				//#endif
				uni.navigateTo({
					url: '../senderList/senderList'
				});
			},
			//定时器
			getDomainSync() {
				const domainInterval = setInterval(() => {
					if (uni.getStorageSync('domain')) {
						clearInterval(domainInterval);
						//#ifdef MP-WEIXIN || MP-ALIPAY
						//先获取用户信息再获取商铺信息
						this.getUser();
						//#endif
						//#ifdef H5
						//公众号授权获取code
						var url = window.location.origin
						uni.setStorageSync('domain', url);
						this.getWxCode();
						//#endif
					}
				}, 200)
			},
			//获取用户信息后获取商家信息
			getUser() {
				var root = this;
				var openid = uni.getStorageSync('openid');
				if (openid != '' || openid == null) {
					//根据不同平台使用login登录方法
					uni.getProvider({
						service: 'oauth',
						success: function(res) {
							uni.login({
								provider: res.provider,
								success: function(res) {
									//#ifdef MP-WEIXIN
									Http.get('wxa_openid', {
										js_code: res.code,
										app_type: 'X_HELP'
									}).then((res) => {
										if (res.data.success) {
											uni.setStorageSync('openid', res.data.data.openid);
											uni.setStorageSync('session_key', res.data.data.session_key);
											root.getP_uuid();
										} else {
											uni.showModal({
												title: '提示',
												content: res.data.message,
											})
										}
									});
									//#endif
									//#ifdef MP-ALIPAY
									Http.get('alipay_user_id', {
										code: res.code,
									}).then((res) => {
										if (res.data.success) {
											uni.setStorageSync('openid', res.data.data.user_id);
											root.getP_uuid();
										} else {
											uni.showModal({
												title: '提示',
												content: res.data.message,
											})
										}
									});
									//#endif
								}
							});
						}
					});
				} else {
					root.getP_uuid();
				}
			},
			//获取p_uuid即商家的id（在这里是scene）
			getP_uuid() {
				var root = this;
				//获取用户是否身份验证过
				Http.get('identity_judge', {
					'openid': uni.getStorageSync('openid')
				}).then((res) => {
					if (res.data.success) {
						var authenticationInfo = '未认证';
						if (res.data.data == 0) {
							authenticationInfo = '未认证';
						} else if (res.data.data == 3) {
							authenticationInfo = '已认证';
						} else if (res.data.data == -1) {
							authenticationInfo = '未通过';
						}
						this.$set(this.shopinfo, 'authenticationInfo', authenticationInfo)
						this.$set(this.shopinfo, 'authenticationState', res.data.data)
					}
				})
				var scene = uni.getStorageSync('scene');
				if (scene == '' || scene == null) {
					Http.get('wx_user', {
						'openid': uni.getStorageSync('openid')
					}).then((res) => {
						if (res.data.success) {
							uni.setStorageSync('scene', res.data.data.p_uuid);

							//获取店铺信息
							root.getShopInfo();
							//获取下单成功广告
							root.getBanners();
						} else {
							uni.showModal({
								title: '提示',
								content: res.data.message,
							})
						}
					})
				} else {
					//获取店铺信息
					root.getShopInfo();
					//获取下单成功广告
					root.getBanners();
				}
			},
			//获取店铺信息
			getShopInfo() {
				var scene = uni.getStorageSync('scene');
				console.log(scene, 'scene')
				var root = this;
				root.getProtocol(scene)
				Http.get('wxa_info', {
					p_uuid: scene
				}).then((res) => {
					if (res.data.success) {
						var data = res.data.data;
						if (data != null && data != '') {
							//判断是否是下单点
							if (data.order_site != undefined && data.order_site != null) {
								//判断下单点是否被禁用
								if (data.order_site.status == -1) {
									uni.setStorageSync('scene', '1');
									uni.setStorageSync('token', '');
									this.saomaMessage = '该二维码已失效'
									root.needScan();
									return false;
								} else {
									this.$set(this.shopinfo, 'ordersite_name', data.order_site.site_name)
								}
							}
							var wxscene = uni.getStorageSync("wxscene");
							//判断是否强制扫码
							// wx.setStorageSync('scan_enable', data.scan_enable);
							if (data.scan_enable == 1 && wxscene != 1011 && wxscene != 1047 && wxscene != 1074) {
								uni.setStorageSync('scene', '');
								uni.setStorageSync('token', '');
								root.needScan();
								return false;
							}
							//显示商户头像和名称
							if (data.site_pic_url && data.site_pic_url != 'null') {
								this.$set(this.shopinfo, 'logo_url', data.site_pic_url)
							}
							this.$set(this.shopinfo, 'site_name', data.site_name)
							this.$set(this.shopinfo, 'autofill', data.autofill)
							this.$set(this.shopinfo, 'lock_sender', data.lock_sender)
							this.$set(this.shopinfo, 'lock_co_name', data.lock_co_name)
							uni.setStorageSync('lock_co_name', data.lock_co_name)
							this.multitude = data.multitude

							uni.setStorageSync('ls', data.logistic_setting)
							this.ls = data.logistic_setting
							console.log(45, this.ls, uni.getStorageSync('ls'))
							this.$set(this.shopinfo, 'co_name_setting', data.co_name_setting)
							this.$set(this.shopinfo, 'print_enable', data.print_enable)
							this.$set(this.shopinfo, 'insure_setting', data.insure_setting)
							this.$set(this.shopinfo, 'extra_setting', data.extra_setting)
							this.$set(this.shopinfo, 'return_setting', data.return_setting)
							this.$set(this.shopinfo, 'logistic_setting', data.logistic_setting)
							this.$set(this.shopinfo, 'reservation', data.reservation)
							if (data.reservation != '0') {
								this.dayTime = this.GetDateStr(0)
								this.start = this.DateFormat1()
							}
							this.vermode = data.ver_mode
							getApp().globalData.vermode = data.ver_mode
							// root.reBackSubmitStatus();
							uni.setStorageSync('uid', data.uid);
							uni.setStorageSync('co_uuid', data.co_uuid);
							uni.setStorageSync('print_enable', data.print_enable);
							root.getToken(data.uid, data.co_uuid);
						} else {
							//扫描错误二维码的时候处理
							if (uni.getStorageSync('wxscene') == 1011 || uni.getStorageSync('wxscene') == 1047) {
								this.saomaMessage = res.data.message
								uni.setStorageSync('scene', '1')
							} else if (uni.getStorageSync('wxscene') == 1074) { //公众号入口进入
								root.saomaMessage = '未找到店铺'
								uni.setStorageSync('scene', '1')
							} else { //非扫描二维码
								uni.setStorageSync('scene', '')
							}
							uni.setStorageSync('token', '');
							root.needScan();
						}
					} else {
						root.saomaMessage = res.data.message
					}
				})
			},
			//获取协议
			getProtocol: function(p_uuid) {
				let root = this;
				if (uni.getStorageSync('showTk') === false) return;
				Http.get('wxa_protocol', {
					p_uuid
				}).then((res) => {
					console.log('获取协议', res);
					if (res.statusCode === 200 && res.data.success && res.data.data.hasOwnProperty('content') && res.data.data.content) {
						uni.showModal({
							title: res.data.data.title,
							content: decodeURI(res.data.data.content).replace(/<[^>]+>/g, ""),
							cancelText: '拒绝',
							confirmText: '同意',
							success: function(res) {
								if (res.confirm) {
									uni.setStorageSync('showTk', false);
								} else if (res.cancel) {
									console.log('用户点击取消');
								}
							}
						})
					}
				})
			},
			//扫码提示
			needScan: function() {
				var root = this;
				var firstOpen = uni.getStorageSync('firstOpen');
				if (firstOpen == 1) {
					uni.setStorageSync('firstOpen', '0');
					if (root.disSubmit) {
						return
					}
					uni.showModal({
						title: '提示',
						showCancel: false,
						content: root.saomaMessage,
						success: function(res) {
							root.disSubmit = true
							root.submitText = '请先扫描打印二维码'
							uni.redirectTo({
								url: '../storeInfo/storeInfo'
							})
						}
					})
				}
			},
			//获取并存储Token
			getToken(uid, co_uuid) {
				var root = this
				Http.get('share_token', {
					uid: uid,
					co_uuid: co_uuid
				}).then((res) => {
					if (res.data.success) {
						let Token = res.data.data.token;
						uni.setStorageSync('token', Token);
						//存储用户登录的puuid
						Http.post('wx_user', {
							'openid': uni.getStorageSync('openid'),
							'p_uuid': uni.getStorageSync('scene'),
							'source': ''
						}).then((res) => {
							if (res.data.success) {
								console.log(res);
								//获取保单类型
								root.getPolicyItems()
								//#ifdef H5
								//查找默认寄件人
								if (uni.getStorageSync('defaultSender') == 1) {
									root.getDefaultSender();
									root.getExpressList();
								}
								//再来一单
								var againOrder = uni.getStorageSync('againOrder');
								if (againOrder == 1) {
									uni.setStorageSync('againOrder', 0);
									root.setAgainFormData();
								}
								//#endif
								//#ifdef MP-WEIXIN
								if (getApp().globalData.vermode == 5) {
									//查找快递列表信息
									root.getExpressList();
								}
								//#endif
							} else {
								uni.showModal({
									title: '提示',
									content: res.data.message,
								})
							}
						})
						if (root.once) {
							return
						}
						root.once = true
						//查找快递列表信息
						root.getExpressList();
						//再来一单
						var againOrder = uni.getStorageSync('againOrder');
						if (againOrder == 1) {
							uni.setStorageSync('againOrder', 0);
							root.setAgainFormData();
						} else {
							//查找默认寄件人
							root.getDefaultSender();
						}
					}
				});
			},
			//获取快递公司列表信息
			getExpressList() {

				Http.get('wxa_eps').then(
					(res) => {

						let arr = [];
						let arr1 = [];
						let arr2 = [];
						let express = res.data.data;
						if (express[0].commodity_key) {
							if (express[0].commodity_key == '保单') {
								this.expressData.displayValue = express[0].commodity ? express[0].commodity.split(",") : '请选择'
								//#ifdef H5
								this.expressData.isInit = true
								//#endif
							}
							let policyArray = uni.getStorageSync('policyArray');
							if (express[0].commodity) {
								let arr = [];
								for (var i = 0; i < policyArray.length; i++) {
									for (var j = 0; j < this.expressData.displayValue.length; j++) {
										if (policyArray[i].value == this.expressData.displayValue[j]) {
											arr.push(policyArray[i].value);
											policyArray[i].checked = true
											this.expressData.policyArray = policyArray
										}
									}
								}
							}
						}
						for (var i = 0; i < express.length; i++) {
							arr.push(express[i].full_name);
							arr1.push(express[i].eps_start_date);
							arr2.push(express[i].eps_end_date);
						}
						this.expressData.expressArray = arr
						this.expressData.epsstartdateArray = arr1
						this.expressData.epsenddateArray = arr2
						this.expressData.express = express
						this.expressData.expressIndex = 0
						//初始化快递信息
						this.handleExpressChange({
							detail: {
								value: "0"
							}
						})
					}
				)
			},
			//更改快递公司联动
			handleExpressChange(e) {
				let root = this;
				let index = e.detail.value;
				root.expressData.expressIndex = index
				root.expressData.form.eps_shipper_code = root.expressData.express[index].shipper_code
				root.expressData.form.config_id = root.expressData.express[index].config_id
				root.expressData.form.cid = root.expressData.express[index].cid
				root.expressData.form.eps_month_code = root.expressData.express[index].month_code
				//console.log('预估-index-pay_type',root.expressData.form.eps_pay_type)
				//console.log('预估-index-eps_type',root.expressData.form.eps_exp_type)
				root.expressData.form.eps_pay_type = root.expressData.express[index].pay_type
				root.expressData.form.eps_exp_type = root.expressData.express[index].eps_type	
				// console.log('预估-index-pay_type---2',root.expressData.form.eps_pay_type)
				// console.log('预估-index-eps_type---2',root.expressData.form.eps_exp_type)
				
				//更改支付方式
				root.getPayType(root.expressData.express[index].shipper_code, index);
				//更改物品类型
				root.getGoodsType(index);
				//更改业务类型
				root.getExpType(root.expressData.express[index].shipper_code, index);
				//更改保价
				root.setInsuredValue(index);
				//更改重量
				root.setDefaultWeight(index);
				//更改体积
				root.setEpsVolume(index);
				//更改额外费用
				root.setExtraFee(index);
				//更改签回单
				root.setReturnSetting(index);
				//更改留言
				root.setMessage(index);
				//更改运费
				// root.setCost(index);
				//更改预约时间
				root.setMakeTime(index);
				//运费修改
				// root.inputWeightBlur(e);
			},
			//更改快递公司联动--预估
			handleExpressChangeYg(e) {
				let root = this;
				let index = e.detail.value;
				console.log('预估-index',index)
				let indexJ = 0
				let arr1 = root.expressData.express
				//根据ID选择expressData.express 中的index
				console.log('预估-数组',arr1)
				            for( let j = 0 ;j< arr1.length;j++){
				                if(root.zxExpresslist[index].id == arr1[j].id){
				                     indexJ = j;
				                }
				            }
				        
				// console.log('预估JJJ',indexJ)
				// console.log('预估-index-修改前',root.expressData.form)
				root.expressData.expressIndex = indexJ
				root.expressData.form.eps_shipper_code = root.expressData.express[indexJ].shipper_code
				root.expressData.form.config_id = root.expressData.express[indexJ].config_id
				root.expressData.form.cid = root.expressData.express[indexJ].cid
				root.expressData.form.eps_month_code = root.expressData.express[indexJ].month_code
				// console.log('预估-indexJ-pay_type',root.expressData.form.eps_pay_type)
				// console.log('预估-indexJ-eps_type',root.expressData.form.eps_exp_type)
				// console.log('预估-indexJ-数组',root.expressData.express[indexJ])
				root.expressData.form.eps_pay_type = root.expressData.express[indexJ].pay_type
				root.expressData.form.eps_exp_type = root.expressData.express[indexJ].eps_type
				// console.log('预估-index-修改后',root.expressData.form)
				// console.log('预估-indexJ-pay_type---2',root.expressData.form.eps_pay_type)
				// console.log('预估-indexJ-eps_type---2',root.expressData.form.eps_exp_type)
				
				//更改支付方式
				root.getPayType(root.expressData.express[indexJ].shipper_code, indexJ);
				//更改物品类型
				root.getGoodsType(indexJ);
				//更改业务类型
				root.getExpType(root.expressData.express[indexJ].shipper_code, indexJ);
				//更改保价
				root.setInsuredValue(indexJ);
				// 更改重量
				root.setValtWeight(indexJ);
				// 更改体积
				root.setEpsVolume(indexJ);
				//更改额外费用
				root.setExtraFee(indexJ);
				//更改签回单
				root.setReturnSetting(indexJ);
				//更改留言
				root.setMessage(indexJ);

				//更改预约时间
				root.setMakeTime(indexJ);
				
				
			},
			//获取支付方式列表信息
			getPayType(code, i) {
				let root = this;
				Http.get('pay_type', {
					shipperCode: code
				}).then(
					(res) => {
						let arr = [];
						let payType = res.data.data;
						root.expressData.payType = payType
						payType.map(function(val, index) {
							arr.push(val.paytypename);
							return val;
						})
						//查找默认支付类型坐标
						let payTypeIndex = root.expressData.express[i].pay_type - 1;
						var show = false;
						if (arr[payTypeIndex] == '月结') {
							var e = {
								detail: {
									value: 2
								}
							}
							//隐藏月结账号
							show = false
							root.handlePayTyprChange(e)
						}
						root.expressData.form.eps_pay_type = res.data.data[payTypeIndex].paytype
						root.expressData.payTypeArray = arr
						root.expressData.payTypeIndex = payTypeIndex
						root.expressData.showMonthCode = show
						if (root.vermode == 1) {
							root.radioChange({
								detail: {
									value: 5
								}
							})
						}
					}
				)
			},
			//更改支付方式联动
			handlePayTyprChange(e) {
				let root = this;
				let index = e.detail.value;
				if (index == '' && index == null) {
					root.expressData.selectPayType = true
				} else {
					root.expressData.isPinkage = index == '2' ? true : false
					root.expressData.payTypeIndex = index
				}
				root.expressData.payTypeIndex = index
				root.expressData.form.eps_pay_type = root.expressData.payType[index].paytype
				root.finishMoreInfo()
			},
			//渲染物品类型
			getGoodsType(index) {
				var arr = this.expressData.goodsType;
				var index = this.findGoodsTypeIndex(index, arr, 'commodity')
				this.expressData.Index = index
				this.expressData.chooseIndex = index
				this.setChooseGoods(index)
			},
			//查找物品类型的位置
			findGoodsTypeIndex(index, arr, name) {
				var root = this;
				var typename = this.expressData.express[index][name];
				if (arr != '' || arr != null) {
					for (var i in arr) {
						if (arr[i].value == typename) {
							this.expressData.othergoodsType = '其他'
							this.expressData.othergoodsType1 = '其他'
							return i;
						}
					}
				}
				this.expressData.othergoodsType = typename
				this.expressData.othergoodsType1 = typename
				return 5
			},
			//渲染物品类型
			setChooseGoods(index) {
				var root = this;
				var data = this.expressData.goodsType;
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
				root.expressData.goodsType = goodsType2
				for (var i in data) {
					if (index == i) {
						root.expressData.goodsType[index].checked = 'checked'
						root.expressData.goodsType = root.expressData.goodsType
						root.expressData.chooseIndex = index
					}
				}
			},
			//显示物品类型选择弹出框
			showModalStatus() {
				// 显示遮罩层
				this.expressData.showModalStatus = true
			},
			//取消--隐藏物品类型选择弹出框
			hideModalStatus() {
				this.expressData.showModalStatus = false
			},
			//确定选择物品类型
			confirmModalStatus() {
				this.expressData.Index = this.expressData.chooseIndex
				this.hideModalStatus()
			},
			//选择物品类型
			selectGoodsType(index) {
				this.setChooseGoods(index)
			},
			//物品类型选择‘其他’，输入信息的实时改变
			changeOthergoodsType(e) {
				var goodsType = e.detail.value;
				this.expressData.othergoodsType1 = goodsType
			},
			//物品类型选择‘其他’，确定
			confirmOtherGood() {
				var root = this;
				if (root.expressData.othergoodsType1 == '') {
					this.expressData.othergoodsType1 = '其他'
				}
				this.expressData.othergoodsType = root.expressData.othergoodsType1
				//状态为5代表其他类型
				this.setChooseGoods(5)
				this.expressData.Index = 5
				this.hideModalStatus()
			},
			//更多设置弹出框
			showMore() {
				this.expressData.showMoreInfo = true
				this.expressData.shade = true
			},
			//完成--更多设置
			finishMoreInfo() {
				let root = this
				this.expressData.showMoreInfo = false
				this.expressData.shade = false
				//计算运费
				if (this.receiverinfo.receiver_province && this.shopinfo.logistic_setting != 0) {
					this.expressData.form.cost = '暂无价格'
					this.expressData.form.eps_name = ''
					this.expressData.form.site = ''
					this.expressData.form.pay_type_name = ''
					this.expressData.form.eps_type_name = ''
					uni.showLoading({
						title: '计算运费中',
						//#ifdef H5 || MP-WEIXIN || MP-BAIDU
						mask: true,
						//#endif
					})
					//获取运费
					Http.get('setting_fee', {
						config_id: this.expressData.form.config_id,
						province: this.receiverinfo.receiver_province,
						city: this.receiverinfo.receiver_city,
						area: this.receiverinfo.receiver_area,
						weight: this.expressData.form.eps_weight,
						pay_type: this.expressData.form.eps_pay_type,
						eps_type: this.expressData.form.eps_exp_type,
						insured_value: this.expressData.form.insured_value
					}).then(
						(res) => {
							if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
								this.expressData.form.cost = res.data.data.cost + '元'
							} else {
								this.expressData.form.cost = res.data.data.cost
							}
							uni.hideLoading();
						}
					)
					//获取当前最低价格快递公司、网点
					// Http.get('wxa_eps', {
					// 	province: this.receiverinfo.receiver_province,
					// 	city: this.receiverinfo.receiver_city,
					// 	area: this.receiverinfo.receiver_area,
					// 	weight: this.expressData.form.eps_weight
					// }).then(
					// 	(res) => {
					// 		uni.hideLoading();
					// 		for (var i = 0; i < res.data.data.length; i++) {
					// 			if (res.data.data[i].lowest) {
					// 				var str = res.data.data[i].cost.replace('元(最低价)', '')
					// 				if (root.expressData.form.cost < str) {
					// 					root.expressData.form.eps_name = root.expressData.express[root.expressData.expressIndex].eps_name
					// 					root.expressData.form.site = root.expressData.express[root.expressData.expressIndex].site
					// 					root.expressData.form.pay_type_name = root.expressData.payTypeArray[root.expressData.payTypeIndex]
					// 					root.expressData.form.eps_type_name = root.expressData.expTypeArray[root.expressData.expressIndex]
					// 				} else {
					// 					root.expressData.form.eps_name = res.data.data[i].eps_name
					// 					root.expressData.form.site = res.data.data[i].site
					// 					root.expressData.form.pay_type_name = res.data.data[i].pay_type_name
					// 					root.expressData.form.eps_type_name = res.data.data[i].eps_type_name
					// 				}
					// 			}
					// 		}
					// 	}
					// )
				}
			},
			//更改业务类型联动
			getExpType(code, i) {
				let root = this;
				Http.get('applets_exp_type', {
					shipperCode: code
				}).then(
					(res) => {
						let arr = [];
						let arr1 = [];
						let expType = res.data.data;
						expType.map(function(val, index) {
							arr.push(val.exptypename);
							arr1.push(val.exptype);
							return val;
						})
						//查找默认业务类型坐标
						let expTypeIndex = root.findTypeIndex(i, arr1, 'eps_type')
						this.expressData.expTypeArray = arr
						this.expressData.expType = expType
						this.expressData.expTypeIndex = expTypeIndex
						this.expressData.form.eps_exp_type = res.data.data[expTypeIndex].exptype
					}
				)
			},
			/**
			 * 查找类型位置
			 * index: 快递在快递列表中的坐标
			 * arr: 所查找的类型的数组
			 * name: 所查找的类型
			 */
			findTypeIndex(index, arr, name) {
				var root = this;
				var typename = this.expressData.express[index][name];
				if (arr != '' || arr != null) {
					var i;
					for (i in arr) {
						if (arr[i] == typename) {
							return i;
						}
					}
					return i;
				}
				return 0;
			},
			//更多设置--业务类型选择器事件
			handleExpTypeChange(e) {
				let root = this;
				let index = e.detail.value;
				if (index != '' && index != null) {
					this.expressData.selectExpType = false
				} else {
					this.expressData.selectExpType = true
				}
				this.expressData.expTypeIndex = index
				this.expressData.form.eps_exp_type = root.expressData.expType[index].exptype
				this.finishMoreInfo()
			},
			//渲保价
			setInsuredValue(index) {
				var val = this.expressData.express[index].insured_value
				this.expressData.form.insured_value = val
			},
			//保价输入框
			inputPrice(e) {
				this.expressData.form.insured_value = e.detail.value
			},
			//渲染重量
			setDefaultWeight(index) {
				var val = this.expressData.express[index].default_weight
				this.expressData.form.eps_weight = val
				this.inputWeightBlur(val)
			},
			//预估重量传递
			setValtWeight(index) {

				let val = this.eps_weight_yg //传值-预估重量
				console.log('传值-预估重量ee', this.eps_weight_yg)
				this.expressData.form.eps_weight = val
				this.inputWeightBlur(val)
			},

			//重量输入框
			inputWeight(e) {
				this.expressData.form.eps_weight = e.detail.value
			},
			//重量输入框失去焦点(计算运费)
			inputWeightBlur(e) {
				var root = this
				//计算运费

				if (root.receiverinfo.receiver_province && root.shopinfo.logistic_setting != 0) {
					root.expressData.form.cost = '暂无价格'
					root.expressData.form.eps_name = ''
					root.expressData.form.site = ''
					root.expressData.form.pay_type_name = ''
					root.expressData.form.eps_type_name = ''
					uni.showLoading({
						title: '计算运费中',
						//#ifdef H5 || MP-WEIXIN || MP-BAIDU
						mask: true,
						//#endif
					})
					//获取运费
					Http.get('setting_fee', {
						config_id: root.expressData.form.config_id,
						province: root.receiverinfo.receiver_province,
						city: root.receiverinfo.receiver_city,
						area: root.receiverinfo.receiver_area,
						weight: root.expressData.form.eps_weight,
						pay_type: root.expressData.form.eps_pay_type,
						eps_type: root.expressData.form.eps_exp_type,
						insured_value: root.expressData.form.insured_value
					}).then(
						(res) => {
							if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
								root.expressData.form.cost = res.data.data.cost + '元'
							} else {
								root.expressData.form.cost = res.data.data.cost
							}
							console.log('选择快递-打印价格', root.expressData.form.cost)
							uni.hideLoading();
						}
					)
					
					
					

					//获取当前最低价格快递公司、网点
					// Http.get('wxa_eps', {
					// 	province: root.receiverinfo.receiver_province,
					// 	city: root.receiverinfo.receiver_city,
					// 	area: root.receiverinfo.receiver_area,
					// 	weight: root.expressData.form.eps_weight
					// }).then(
					// 	(res) => {
					// 		uni.hideLoading();
					// 		for (var i = 0; i < res.data.data.length; i++) {
					// 			if (res.data.data[i].lowest) {
					// 				var str = res.data.data[i].cost.replace('元(最低价)', '')
					// 				if (this.data.allData.form.cost < str) {
					// 					root.expressData.form.eps_name = root.expressData.express[root.expressData.expressIndex].eps_name
					// 					root.expressData.form.site = root.expressData.express[root.expressData.expressIndex].site
					// 					root.expressData.form.pay_type_name = root.expressData.payTypeArray[root.expressData.payTypeIndex]
					// 					root.expressData.form.eps_type_name = root.expressData.expTypeArray[root.expressData.expressIndex]
					// 				} else {
					// 					root.expressData.form.eps_name = res.data.data[i].eps_name
					// 					root.expressData.form.site = res.data.data[i].site
					// 					root.expressData.form.pay_type_name = res.data.data[i].pay_type_name
					// 					root.expressData.form.eps_type_name = res.data.data[i].eps_type_name
					// 				}
					// 			}
					// 		}
					// 	}
					// )
				}
			},
			//渲染额外费用
			setExtraFee(index) {
				var val = this.expressData.express[index].extra_fee
				this.expressData.form.extra_fee = val
			},
			//渲染体积
			setEpsVolume(index) {
				var val = this.expressData.express[index].default_volume
				this.expressData.form.eps_volume = val
			},
			//额外费用输入框
			inputExtra(e) {
				this.expressData.form.extra_fee = e.detail.value
			},
			//体积输入框
			inputEpsVolume(e) {
				this.expressData.form.eps_volume = e.detail.value
			},
			//渲染签回单
			setReturnSetting(index) {
				var val = this.expressData.express[index].need_return
				this.expressData.form.isChecked = val == 1 ? true : false
				this.expressData.form.eps_need_return = val
			},
			//签回单开光按钮事件
			switchReturnChange(e) {
				this.expressData.form.eps_need_return = e.detail.value ? 1 : 0
			},
			//渲染留言
			setMessage(index) {
				var mes = this.expressData.express[index].default_message
				this.expressData.form.eps_remark = mes
			},
			//留言输入框
			inputRemark(e) {
				this.expressData.form.eps_remark = e.detail.value
			},
			//渲染运费
			setCost(index) {
				var root = this
				var default_weight = root.expressData.express[index].default_weight
				//计算运费
				console.log('重量计算-重量', default_weight)
				console.log('重量计算运费-前', root.expressData.form.cost)
				if (root.receiverinfo.receiver_province && root.shopinfo.logistic_setting != 0) {
					root.expressData.form.cost = '暂无价格'
					root.expressData.form.eps_name = ''
					root.expressData.form.site = ''
					root.expressData.form.pay_type_name = ''
					root.expressData.form.eps_type_name = ''
					uni.showLoading({
						title: '计算运费中',
						//#ifdef H5 || MP-WEIXIN || MP-BAIDU
						mask: true,
						//#endif
					})
					//获取运费
					Http.get('setting_fee', {
						config_id: root.expressData.form.config_id,
						province: root.receiverinfo.receiver_province,
						city: root.receiverinfo.receiver_city,
						area: root.receiverinfo.receiver_area,
						weight: default_weight,
						pay_type: root.expressData.form.eps_pay_type,
						eps_type: root.expressData.form.eps_exp_type,
						insured_value: root.expressData.form.insured_value
					}).then(
						(res) => {
							console.log('重量计算运费-数组', res.data.data)
							if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
								root.expressData.form.cost = res.data.data.cost + '元'
							} else {
								root.expressData.form.cost = res.data.data.cost
							}
							uni.hideLoading();
							console.log('重量计算运费-后', root.expressData.form.cost)
						}
					)

					//获取当前最低价格快递公司、网点
					// Http.get('wxa_eps', {
					// 	province: root.receiverinfo.receiver_province,
					// 	city: root.receiverinfo.receiver_city,
					// 	area: root.receiverinfo.receiver_area,
					// 	weight: default_weight
					// }).then(
					// 	(res) => {
					// 		uni.hideLoading();
					// 		for (var i = 0; i < res.data.data.length; i++) {
					// 			if (res.data.data[i].lowest) {
					// 				var str = res.data.data[i].cost.replace('元(最低价)', '')
					// 				if (root.expressData.form.cost < str) {
					// 					root.expressData.form.eps_name = root.expressData.express[root.expressData.expressIndex].eps_name
					// 					root.expressData.form.site = root.expressData.express[root.expressData.expressIndex].site
					// 					root.expressData.form.pay_type_name = root.expressData.payTypeArray[root.expressData.payTypeIndex]
					// 					root.expressData.form.eps_type_name = root.expressData.expTypeArray[root.expressData.expressIndex]
					// 				} else {
					// 					root.expressData.form.eps_name = res.data.data[i].eps_name
					// 					root.expressData.form.site = res.data.data[i].site
					// 					root.expressData.form.pay_type_name = res.data.data[i].pay_type_name
					// 					root.expressData.form.eps_type_name = res.data.data[i].eps_type_name
					// 				}
					// 			}
					// 		}
					// 	}
					// )
				}
			},
			//渲染预约时间
			setMakeTime(index) {
				var eps_start_date = this.expressData.epsstartdateArray[index]
				var eps_end_date = this.expressData.epsenddateArray[index]
				this.eps_start_date = ''
				this.eps_end_date = ''
				if (eps_start_date != null) {
					this.expressData.form.eps_start_date = eps_start_date
					this.eps_start_date = eps_start_date.substring(eps_start_date.length - 8).substring(0, 5)
				}
				if (eps_end_date != null) {
					this.expressData.form.eps_end_date = eps_end_date
					this.eps_end_date = eps_end_date.substring(eps_end_date.length - 8).substring(0, 5)
				}
				//  console.log(this.data.eps_start_date, this.data.eps_end_date)
			},
			//再来一单渲染
			setAgainFormData() {
				var root = this;
				var againOrderInfo = uni.getStorageSync('againOrderInfo');
				if (root.shopinfo.lock_sender != 1) {
					uni.setStorageSync('senderInfo', {
						sender_address: againOrderInfo.sender_address,
						sender_city: againOrderInfo.sender_city_name,
						sender_area: againOrderInfo.sender_exp_area_name,
						sender_phone: againOrderInfo.sender_mobile,
						sender_tel: againOrderInfo.sender_mobile2,
						sender_name: againOrderInfo.sender_name,
						sender_company: againOrderInfo.sender_company,
						sender_province: againOrderInfo.sender_province_name,
						lock_sender: root.shopinfo.lock_sender,
					});
				}
				uni.setStorageSync('receiveInfo', {
					receiver_id: againOrderInfo.receiver_id,
					receiver_address: againOrderInfo.receiver_address,
					receiver_city: againOrderInfo.receiver_city_name,
					receiver_area: againOrderInfo.receiver_exp_area_name,
					receiver_phone: againOrderInfo.receiver_mobile,
					receiver_tel: againOrderInfo.receiver_mobile2,
					receiver_name: againOrderInfo.receiver_name,
					receiver_company: againOrderInfo.receiver_company,
					receiver_province: againOrderInfo.receiver_province_name,
					warranty_cost: againOrderInfo.warranty_cost,
					car_id: againOrderInfo.car_id
				});
				root.setFormData();
			},
			//查找默认寄件信息
			getDefaultSender() {
				var root = this;
				Http.get('wxa_def_add', {
					'uid': uni.getStorageSync('uid')
				}).then(
					(res) => {
						var data = res.data.data;
						var defaultAddress = [];
						if (data.length > 0) {
							//有数据则循环格式化数据
							for (var index in data) {
								var re = {}
								re.sender_name = data[index].name
								re.sender_company = data[index].sender_company
								re.sender_phone = data[index].phone
								re.sender_tel = data[index].tel
								re.sender_province = data[index].province
								re.sender_city = data[index].city
								re.sender_area = data[index].region
								re.sender_address = data[index].detail
								defaultAddress.push(re)
							}
							getApp().globalData.defaultsender = defaultAddress;
							//判断是否开启默认渲染寄件人
							if (root.shopinfo.autofill == '1') {
								uni.setStorageSync('senderInfo', {
									sender_province: res.data.data[0].province,
									sender_city: res.data.data[0].city,
									sender_area: res.data.data[0].region,
									sender_address: res.data.data[0].detail,
									sender_name: res.data.data[0].name,
									sender_phone: res.data.data[0].phone,
									sender_tel: res.data.data[0].tel,
									sender_company: res.data.data[0].sender_company,
									lock_sender: res.data.data[0].lock_sender,
								});
							} else {
								uni.removeStorageSync('senderInfo');
								// 关闭自动填充 客户看不到商家设置的常用寄件人
								getApp().globalData.defaultsender = []
							}
							//#ifndef h5
							root.setFormData();
							//#endif
						} else {
							uni.removeStorageSync('senderInfo')
						}
					}
				)
			},
			//设置默认信息
			setFormData() {
				let root = this
				let receiverInfo = uni.getStorageSync('receiveInfo');
				if (receiverInfo) {
					this.$set(this.receiverinfo, 'receiver_name', receiverInfo.receiver_name ? receiverInfo.receiver_name : '')
					this.$set(this.receiverinfo, 'receiver_phone', receiverInfo.receiver_phone ? receiverInfo.receiver_phone : '')
					this.$set(this.receiverinfo, 'receiver_tel', receiverInfo.receiver_tel ? receiverInfo.receiver_tel : '')
					this.$set(this.receiverinfo, 'receiver_province', receiverInfo.receiver_province ? receiverInfo.receiver_province :
						'')
					this.$set(this.receiverinfo, 'receiver_city', receiverInfo.receiver_city ? receiverInfo.receiver_city : '')
					this.$set(this.receiverinfo, 'receiver_area', receiverInfo.receiver_area ? receiverInfo.receiver_area : '')
					this.$set(this.receiverinfo, 'receiver_address', receiverInfo.receiver_address ? receiverInfo.receiver_address :
						'')
					this.$set(this.receiverinfo, 'receiver_company', receiverInfo.receiver_company ? receiverInfo.receiver_company :
						'')
					this.$set(this.receiverinfo, 'receiver_name', receiverInfo.receiver_name ? receiverInfo.receiver_name : '')
					this.$set(this.receiverinfo, 'receiver_name', receiverInfo.receiver_name ? receiverInfo.receiver_name : '')
					this.expressData.form.warranty_cost = receiverInfo.warranty_cost ? receiverInfo.warranty_cost : '0'
					this.expressData.form.car_id = receiverInfo.car_id ? receiverInfo.car_id : ''
					this.expressData.form.goods_name1 = this.expressData.displayValue
					uni.removeStorageSync('receiveInfo');

					//计算运费
					if (this.receiverinfo.receiver_province && this.shopinfo.logistic_setting != 0) {
						this.expressData.form.cost = '暂无价格'
						this.expressData.form.eps_name = ''
						this.expressData.form.site = ''
						this.expressData.form.pay_type_name = ''
						this.expressData.form.eps_type_name = ''
						uni.showLoading({
							title: '计算运费中',
							//#ifdef H5 || MP-WEIXIN || MP-BAIDU
							mask: true,
							//#endif
						})
						// 获取运费
						Http.get('setting_fee', {
							config_id: this.expressData.form.config_id,
							province: receiverInfo.receiver_province,
							city: receiverInfo.receiver_city,
							area: receiverInfo.receiver_area,
							weight: this.expressData.form.eps_weight,
							pay_type: this.expressData.form.eps_pay_type,
							eps_type: this.expressData.form.eps_exp_type,
							insured_value: this.expressData.form.insured_value
						}).then(
							(res) => {
								if (res.data.data.cost != '暂无价格' && res.data.data.cost != '当前快递不支持该地区') {
									this.expressData.form.cost = res.data.data.cost + '元'
								} else {
									this.expressData.form.cost = res.data.data.cost
								}
								uni.hideLoading();
							}
						)
						// 获取当前最低价格快递公司、网点
						// Http.get('wxa_eps', {
						// 	province: receiverInfo.receiver_province,
						// 	city: receiverInfo.receiver_city,
						// 	area: receiverInfo.receiver_area,
						// 	weight: this.expressData.form.eps_weight,
						// }).then(
						// 	(res) => {
						// 		uni.hideLoading();
						// 		for (var i = 0; i < res.data.data.length; i++) {
						// 			if (res.data.data[i].lowest) {
						// 				var str = res.data.data[i].cost.replace('元(最低价)', '')
						// 				var str = res.data.data[i].cost.replace('元(最低价)', '')
						// 				if (root.expressData.form.cost < str) {
						// 					root.expressData.form.eps_name = root.expressData.express[root.expressData.expressIndex].eps_name
						// 					root.expressData.form.site = root.expressData.express[root.expressData.expressIndex].site
						// 					root.expressData.form.pay_type_name = root.expressData.payTypeArray[root.expressData.payTypeIndex]
						// 					root.expressData.form.eps_type_name = root.expressData.expTypeArray[root.expressData.expressIndex]
						// 				} else {
						// 					root.expressData.form.eps_name = res.data.data[i].eps_name
						// 					root.expressData.form.site = res.data.data[i].site
						// 					root.expressData.form.pay_type_name = res.data.data[i].pay_type_name
						// 					root.expressData.form.eps_type_name = res.data.data[i].eps_type_name
						// 				}
						// 			}
						// 		}
						// 	}
						// )
					}

				}
				let senderInfo = uni.getStorageSync('senderInfo');
				if (senderInfo) {
					this.$set(this.senderinfo, 'sender_name', senderInfo.sender_name ? senderInfo.sender_name : '')
					this.$set(this.senderinfo, 'sender_phone', senderInfo.sender_phone ? senderInfo.sender_phone : '')
					this.$set(this.senderinfo, 'sender_tel', senderInfo.sender_tel ? senderInfo.sender_tel : '')
					this.$set(this.senderinfo, 'sender_province', senderInfo.sender_province ? senderInfo.sender_province : '')
					this.$set(this.senderinfo, 'sender_city', senderInfo.sender_city ? senderInfo.sender_city : '')
					this.$set(this.senderinfo, 'sender_area', senderInfo.sender_area ? senderInfo.sender_area : '')
					this.$set(this.senderinfo, 'sender_address', senderInfo.sender_address ? senderInfo.sender_address : '')
					this.$set(this.senderinfo, 'sender_company', senderInfo.sender_company ? senderInfo.sender_company : '')
					if (this.shopinfo.lock_sender != 1) {
						uni.removeStorageSync('senderInfo');
					}
				}
				if (this.shopinfo.lock_co_name == 1) {
					this.$set(this.senderinfo, 'sender_company', this.shopinfo.co_name_setting || '')
				}
			},
			//包邮模式单选
			radioChange(e) {
				let root = this;
				let radioVal = e.detail.value;
				if (radioVal == "1") {
					// console.log('不包邮')
					root.expressData.payTypeIndex = '0'
					root.expressData.form.eps_cost_model = 1
					root.expressData.form.isPinkage = true
					root.expressData.form.eps_pay_type = root.expressData.payType[0].paytype
				} else if (radioVal == "3") {
					// console.log("半包邮")
					root.expressData.payTypeIndex = '2'
					root.expressData.form.eps_cost_model = 3
					root.expressData.form.isPinkage = true
					root.expressData.form.eps_pay_type = root.expressData.payType[2].paytype
				} else {
					// console.log("包邮");
					root.expressData.payTypeIndex = '2'
					root.expressData.form.eps_actual_cost = ''
					root.expressData.form.eps_weight = ''
					root.expressData.form.eps_cost_model = 5
					root.expressData.form.isPinkage = false
					root.expressData.form.eps_pay_type = root.expressData.payType[2].paytype
				}
			},
			//重量输入框事件
			inputWeight1(e) {
				var root = this;
				root.expressData.form.eps_weight = e.detail.value
			},
			//运费输入框事件
			inputCost(e) {
				var root = this;
				root.expressData.form.eps_actual_cost = e.detail.value
			},
			//身份证信息框点击事件
			tapIdcartinfo() {
				var root = this
				if (!root.idCartName && root.receiverinfo.receiver_name) {
					root.idCartName = root.receiverinfo.receiver_name
				}
				root.showIdCartInputBox = true
			},
			//身份证姓名输入框事件
			bindinputIdCartName: function(e) {
				this.idCartName = e.detail.value
			},
			//身份证号码输入框事件
			bindinputIdCartNum: function(e) {
				this.idCartNum = e.detail.value
			},
			//身份证信息框--取消
			cancelInputIdCart: function() {
				this.showIdCartInputBox = false
				this.idCartName = ''
				this.idCartNum = ''
			},
			//身份证信息框--确定
			confirmInputIdCart: function() {
				let _this = this;
				if (_this.idCartName && _this.idCartNum) {
					if (!_this.isIdCard(_this.idCartNum)) {
						uni.showModal({
							title: '提示',
							showCancel: false,
							content: '请录入正确的身份证号码',
							success: function(res) {}
						})
						return;
					}
					_this.expressData.form.receiver_identity = this.idCartNum
					_this.expressData.form.receiver_identity_name = this.idCartName
					_this.showIdCartInputBox = false
				} else {
					uni.showToast({
						title: '请填写完整',
					})
				}
			},
			// 身份证号码正则
			isIdCard(id) {
				// 1 "验证通过!", 0 校验不通过
				var format =
					/^(([1][1-5])|([2][1-3])|([3][1-7])|([4][1-6])|([5][0-4])|([6][1-5])|([7][1])|([8][1-2]))\d{4}(([1][9]\d{2})|([2]\d{3}))(([0][1-9])|([1][0-2]))(([0][1-9])|([1-2][0-9])|([3][0-1]))\d{3}[0-9xX]$/;
				//号码规则校验
				if (!format.test(id)) {
					return false;
				}
				//区位码校验
				//出生年月日校验   前正则限制起始年份为1900;
				var year = id.substr(6, 4), //身份证年
					month = id.substr(10, 2), //身份证月
					date = id.substr(12, 2), //身份证日
					time = Date.parse(month + '-' + date + '-' + year), //身份证日期时间戳date
					now_time = Date.parse(new Date()), //当前时间戳
					dates = (new Date(year, month, 0)).getDate(); //身份证当月天数
				if (time > now_time || date > dates) {
					return false
				}
				//校验码判断
				var c = new Array(7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2); //系数
				var b = new Array('1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'); //校验码对照表
				var id_array = id.split("");
				var sum = 0;
				for (var k = 0; k < 17; k++) {
					sum += parseInt(id_array[k]) * parseInt(c[k]);
				}
				if (id_array[17].toUpperCase() != b[sum % 11].toUpperCase()) {
					return false
				}
				return true
			},
			//获取保单类型
			getPolicyItems: function() {
				Http.get('get_items').then(
					(res) => {
						let arr = [];
						let express = res.data.data;
						for (var i = 0; i < express.length; i++) {
							let obj = {
								value: express[i].value,
								id: express[i].id,
								checked: false
							}
							arr.push(obj);
						}
						this.expressData.policyArray = arr
						uni.setStorageSync('policyArray', this.expressData.policyArray);
					}
				)
			},
			//保单类型选择弹出框
			showPolicyModal() {
				let policyArray = uni.getStorageSync('policyArray');
				console.log('policyArray:', policyArray);
				let arr = [];
				for (var i = 0; i < policyArray.length; i++) {
					for (var j = 0; j < this.expressData.displayValue.length; j++) {
						if (policyArray[i].value == this.expressData.displayValue[j]) {
							arr.push(policyArray[i].value);
							policyArray[i].checked = true
							this.expressData.policyArray = policyArray
							console.log('dd')
						}
						this.expressData.policyArray = policyArray
					}
					this.expressData.policyArray = policyArray
				}
				console.log(this.expressData.policyArray)
				this.expressData.showPolicyModal = true
			},
			//取消--隐藏保单类型选择弹出框
			hidePolicyModal() {
				this.expressData.showPolicyModal = false
			},
			//确定--隐藏保单类型选择弹出框
			confirmPolicyModal() {
				this.displayValue = this.expressData.form.goods_name1 || '请选择'
				this.expressData.showPolicyModal = false
				// console.log(this.expressData.form.goods_name1,'e.detail.value')
			},
			//保单类型多选
			checkboxPolicyChange: function(e) {
				this.expressData.form.goods_name1 = e.detail.value.length != '0' ? e.detail.value : '请选择';
				this.expressData.displayValue = e.detail.value.length != '0' ? e.detail.value.join(',') : '请选择'
				//#ifdef H5
				this.expressData.isInit = false
				//#endif
			},
			//保单金额输入框事件
			inputWarrantyCost(e) {
				this.expressData.form.warranty_cost = e.detail.value
			},
			//车牌号输入框事件
			inputCarId(e) {
				this.expressData.form.car_id = e.detail.value
			},
			//日期选择器（今天、明天、后天）
			bindDaysPickerChange(e) {
				var day = ''
				switch (e.detail.value) {
					case '0':
						day = this.GetDateStr(0)
						break;
					case '1':
						day = this.GetDateStr(1)
						break;
					default:
						day = this.GetDateStr(2)
				}
				this.dayTime = day
				this.dayIndex = e.detail.value
				if (this.eps_start_date != '' || this.eps_end_date != '') {
					var eps_start_date = day + ' ' + this.eps_start_date
					var eps_end_date = day + ' ' + this.eps_end_date
					this.expressData.form.eps_start_date = eps_start_date
					this.expressData.form.eps_end_date = eps_end_date
				}
			},
			//获取今天、明天、后台日期
			GetDateStr(AddDayCount) {
				var dd = new Date();
				dd.setDate(dd.getDate() + AddDayCount); //获取AddDayCount天后的日期 
				var y = dd.getFullYear(); //获取当前年份的日期 
				var m = dd.getMonth() + 1; //获取当前月份的日期 
				var d = dd.getDate(); //获取当前天数的日期
				if (d >= 10) {
					return y + "-" + m + "-" + d;
				} else {
					return y + "-" + m + "-0" + d;
				}
			},
			//时间选择器开始时间
			onstartTime() {
				this.start = this.DateFormat1()
			},
			//最早上门时间选择器
			onStartTimePickerChange(e) {
				let root = this
				var startTime = ''
				startTime = root.dayTime + ' ' + e.detail.value
				var time = this.DateFormat().split(':').join('').split('-').join('').split(' ').join('') - startTime.split(':').join(
					'').split('-').join('').split(' ').join('');
				var time1 = startTime.split(':').join('').split('-').join('').split(' ').join('') - root.expressData.form.eps_end_date
					.split(':').join('').split('-').join('').split(' ').join('');

				if (time > 0) {
					uni.showModal({
						title: '最早上门时间需大于当前时间',
					})
					root.expressData.form.eps_start_date = root.expressData.form.eps_start_date
					root.eps_start_date = root.eps_start_date
					return
				} else if (root.expressData.form.eps_end_date && time1 > 0) {
					uni.showModal({
						title: '最早上门时间需小于最晚上门时间',
					})
					root.expressData.form.eps_start_date = root.expressData.form.eps_start_date
					root.eps_start_date = root.eps_start_date
					return
				} else {
					root.expressData.form.eps_start_date = startTime
					root.eps_start_date = e.detail.value
				}
			},
			//最晚上门时间选择器
			onEndTimePickerChange(e) {
				let root = this
				var endTime = ''
				endTime = root.dayTime + ' ' + e.detail.value
				var time = root.expressData.form.eps_start_date.split(':').join('').split('-').join('').split(' ').join('') -
					endTime.split(':').join('').split('-').join('').split(' ').join('');
				console.log(endTime, time)
				if (time > 0) {
					uni.showModal({
						title: '最晚上门时间需大于最早上门时间',
					})
					root.expressData.form.eps_end_date = root.expressData.form.eps_end_date
					root.eps_end_date = root.eps_end_date
					return
				}
				root.expressData.form.eps_end_date = endTime
				root.eps_end_date = e.detail.value
			},
			//获取当前时间 格式为2020-03-23 14:45
			DateFormat() {
				let date = new Date(),
					currentTime,
					year = date.getFullYear(), //得到年份
					month = date.getMonth() + 1, //得到月份
					date1 = date.getDate(), //得到日期
					hour = date.getHours() < 10 ? "0" + date.getHours() : date.getHours(),
					minute = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
				if (date1 >= 10) {
					currentTime = year + '-' + month + '-' + date1 + ' ' + hour + ':' + minute;
				} else {
					currentTime = year + '-' + month + '-0' + date1 + ' ' + hour + ':' + minute;
				}
				return currentTime;
			},
			//获取当前时间 格式为14:45
			DateFormat1() {
				let date = new Date(),
					currentTime,
					hour = date.getHours() < 10 ? "0" + date.getHours() : date.getHours(),
					minute = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
				currentTime = hour + ':' + minute;
				return currentTime;
			},
			//获取banner广告
			getBanners() {
				Http.get('ads', {
					position: '2'
				}).then((res) => {
					if (res.data.success) {
						this.bannerList = res.data.data
					}
				})
			},
			//点击广告跳转
			goBanner(bannerList) {
				let root = this;
				if (bannerList.type == '1') {
					uni.navigateTo({
						url: '../bannerDetail/bannerDetail?url=' + bannerList.url,
						success(res) {
							root.clickBanner(bannerList.id);
							root.hideBanner = false
						},
					})
				} else {
					uni.navigateToMiniProgram({
						appId: bannerList.app_id,
						path: bannerList.url,
						extraData: {
							foo: 'bar'
						},
						envVersion: 'release',
						success(res) {
							root.clickBanner(bannerList.id);
							root.hideBanner = false
						},
						fail(res) {

						}
					})
				}
			},
			//广告点击量
			clickBanner(id) {
				Http.get('ads_click', {
					id: id
				}).then((res) => {
					if (res.data.success) {
						console.log(res.data.data)
					}
				})
			},
			//核对信息弹出框--取消
			orderCancel() {
				var root = this
				root.expressData.showShade = false
				root.expressData.form.confirm_box = false
			},
			//核对信息弹出框--确定
			orderConfirm() {
				var root = this;
				if (root.shopinfo.print_enable == 2) {
					uni.showModal({
						title: '提示',
						content: '是否立即打印订单',
						cancelText: '否',
						confirmText: '是',
						success: function(res) {
							if (res.confirm) {
								root.order_confirm_ing(1);
								console.log('用户点击确定');
							} else if (res.cancel) {
								root.order_confirm_ing(0);
								console.log('用户点击取消');
							}
						}
					})
				} else {
					root.order_confirm_ing(root.shopinfo.print_enable);
				}
			},
			//确认(核对信息)
			order_confirm_ing(print_enable) {
				let form = this.expressData.form;
				var root = this;
				uni.showLoading({
					title: '正在提交...',
					mask: true
				})
				root.expressData.showShade = false
				root.expressData.form.confirm_box = false
				var expData = uni.getStorageSync('expresslist')
				var i = root.expressData.expressIndex
				var is_notice = expData[i].is_notice
				//获取打印机号
				var myscene = uni.getStorageSync('scene');
				var para = {
					//#ifdef H5
					source: 27,
					//#endif

					//#ifdef MP-WEIXIN
					source: 7,
					//#endif

					//#ifdef MP-ALIPAY
					source: 17,
					//#endif
					config_id: form.config_id || '',
					eps_weight: form.eps_weight == '' ? root.expressData.express[root.expressData.expressIndex].default_weight : form
						.eps_weight,
					eps_actual_cost: form.eps_actual_cost,
					eps_cost_model: form.eps_cost_model,
					receiver_address: root.receiverinfo.receiver_address,
					receiver_company: root.receiverinfo.receiver_company,
					receiver_mobile: root.receiverinfo.receiver_phone,
					receiver_tel: root.receiverinfo.receiver_tel,
					receiver_name: root.receiverinfo.receiver_name,
					receiver_city_name: root.receiverinfo.receiver_city.replace(/\s+/g, ""),
					receiver_exp_area_name: root.receiverinfo.receiver_area.replace(/\s+/g, ""),
					receiver_province_name: root.receiverinfo.receiver_province.replace(/\s+/g, ""),
					sender_address: root.senderinfo.sender_address,
					sender_city_name: root.senderinfo.sender_city,
					sender_exp_area_name: root.senderinfo.sender_area,
					sender_mobile: root.senderinfo.sender_phone,
					sender_tel: root.senderinfo.sender_tel,
					sender_name: root.senderinfo.sender_name,
					sender_company: root.senderinfo.sender_company,
					sender_province_name: root.senderinfo.sender_province,
					eps_shipper_code: root.expressData.express[root.expressData.expressIndex].shipper_code,
					eps_is_notice: is_notice,
					eps_month_code: form.eps_month_code,
					eps_exp_type: form.eps_exp_type,
					eps_pay_type: form.eps_pay_type,
					eps_remark: form.eps_remark,
					wc_oid: uni.getStorageSync('openid'),
					p_uuid: myscene,
					biz_code: print_enable == 3 ? 1006 : 1005,
					print_enable: print_enable,
					warranty_cost: form.warranty_cost || 0,
					car_id: form.car_id,
					sub_print: this.sub_print, //全部打印、只打母单
					printer_sn: this.printer_sn
				};
				//保价
				if (root.shopinfo.insure_setting == 1) {
					para.insured_value = root.expressData.form.insured_value || 0;
				}
				//额外费用
				if (root.shopinfo.extra_setting == 1) {
					para.extra_fee = root.expressData.form.extra_fee || 0;
				}
				//体积
				if (root.expressData.form.eps_shipper_code == "ANE") {
					para.eps_volume = root.expressData.form.eps_volume || 0;
				}
				//预约取件时间
				if (root.expressData.form.eps_start_date != '' || root.expressData.form.eps_end_date != '') {
					if (root.shopinfo.reservation != 0 && (root.expressData.form.eps_shipper_code == "UC" || root.expressData.form.eps_shipper_code ==
							"ZTO" || root.expressData.form.eps_shipper_code == "YTO" || root.expressData.form.eps_shipper_code == "DBL" ||
							root.expressData.form.eps_shipper_code == "ANE" || root.expressData.form.eps_shipper_code == "YZPY")) {
						para.eps_start_date = root.expressData.form.eps_start_date + ':00' || '';
						para.eps_end_date = root.expressData.form.eps_end_date + ':00' || '';
					}
					if (root.shopinfo.reservation != 0 && (root.expressData.form.eps_shipper_code == "KYE" || root.expressData.form.eps_shipper_code ==
							"SF" || root.expressData.form.eps_shipper_code == "SURE" || root.expressData.form.eps_shipper_code == "SFM")) {
						para.eps_start_date = root.expressData.form.eps_start_date + ':00' || '';
					}
				}
				//运费
				if (root.shopinfo.logistic_setting == 1) {
					para.cost = root.expressData.form.cost || 0;
				}
				//签回单
				if (root.shopinfo.return_setting == 1) {
					para.eps_need_return = root.expressData.form.eps_need_return || 0;
				}
				if (root.vermode == '4') {
					para.receiver_identity = root.expressData.form.receiver_identity;
					para.receiver_identity_name = root.expressData.form.receiver_identity_name;
				}

				if (root.vermode == '5') {
					console.log(root.expressData.form.goods_name1, 'goods_name1')
					para.goods_name = root.expressData.form.goods_name1.toString();
				} else {
					para.goods_name = root.expressData.Index == 5 ? root.expressData.othergoodsType : root.expressData.goodsType[root.expressData
						.Index].value;
				}
				if (root.multitude != 0) {
					//清除空格
					root.receiverinfo1.receiver_province_name.replace(/\s+/g, "")
					root.receiverinfo1.receiver_city_name.replace(/\s+/g, "")
					root.receiverinfo1.receiver_exp_area_name.replace(/\s+/g, "")
					let receiverArr = []
					receiverArr.push(root.receiverinfo1);
					console.log(32, receiverArr)
					let params = params;
					let key1 = "receiver";
					let value1 = JSON.stringify(receiverArr);
					let key2 = "eps_quantity";
					let value2 = root.eps_quantity;
					let key3 = "receiverBatchNum";
					let value3 = root.receiverBatchNum;            
					para[key1] = value1;
					para[key2] = value2;
					para[key3] = value3;
					para.biz_code = 51005;
				}
				Http.post('order2', para).then(function(res) {
					uni.hideLoading();
					if (res.data.success) {
						console.log('下单状态：', print_enable);
						if(print_enable == 1){//1下单时打印
							console.log('获取打印机');
							if (res.data.data.printer_list && res.data.data.printer_list.length > 1) {//多台打印机
								root.printer_list = res.data.data.printer_list;
								root.show_pop_printer = true;
								uni.hideLoading();
							}else{
								console.log('下单结果');
								//成功
								// setTimeout(function() {
									uni.hideLoading();
									root.printer_sn = ''; //清除打印机
									root.hideBanner = true;
									root.banner_title = '下单成功';
									root.banner_msg = res.data.message;
									root.banner_success = true;
									uni.removeStorageSync('receiveInfo');
									root.receiverinfo.receiver_name = '';
									root.receiverinfo.receiver_phone = '';
									root.receiverinfo.receiver_tel = '';
									root.receiverinfo.receiver_company = '';
									root.receiverinfo.receiver_province = '';
									root.receiverinfo.receiver_city = '';
									root.receiverinfo.receiver_area = '';
									root.receiverinfo.receiver_address = '';
									root.receiverinfo.eps_start_date = '';
									root.receiverinfo.eps_end_date = '';
									root.print_scan_img = res.data.data;
									root.dayIndex = 0;
									// root.eps_start_date = '';
									// root.eps_end_date = '';
								// }, 2000)
							}
						}else{
							console.log('下单结果');
							//成功
							// setTimeout(function() {
								uni.hideLoading();
								root.printer_sn = ''; //清除打印机
								root.hideBanner = true;
								root.banner_title = '下单成功';
								root.banner_msg = res.data.message;
								root.banner_success = true;
								uni.removeStorageSync('receiveInfo');
								root.receiverinfo.receiver_name = '';
								root.receiverinfo.receiver_phone = '';
								root.receiverinfo.receiver_tel = '';
								root.receiverinfo.receiver_company = '';
								root.receiverinfo.receiver_province = '';
								root.receiverinfo.receiver_city = '';
								root.receiverinfo.receiver_area = '';
								root.receiverinfo.receiver_address = '';
								root.receiverinfo.eps_start_date = '';
								root.receiverinfo.eps_end_date = '';
								root.print_scan_img = res.data.data;
								root.dayIndex = 0;
								// root.eps_start_date = '';
								// root.eps_end_date = '';
							// }, 2000)
						}
					} else {
						uni.hideLoading();
						root.printer_sn = ''; //清除打印机
						root.hideBanner = true;
						root.banner_msg = res.data.message;
						root.banner_title = '下单失败';
						root.banner_success = false;
					}
				});
			},
			//下单后,检测到多台打印机=>打印
			order_confirm_printe(e){
				console.log('检测到多台打印机', e.printer_sn);
				let printId = uni.getStorageSync('printId');
				this.printer_sn = e.printer_sn;
				this.order_confirm_ing(1);
				this.show_pop_printer = false;
			},
			//跳转到扫码打印页面
			scan_print() {
				this.hideBanner = false
				uni.navigateTo({
					url: '../scanPrint/scanPrint?print_scan_img=' + this.print_scan_img
				})
			},
			//关闭下单成功、失败弹出框
			hidebanner() {
				this.hideBanner = false
			},
			/*
			 *返回：edition：ent为企业版，edition_detail：standard（标准版），vip（高级版）
			 */
			checkVersion() {
				Http.get('check_edition', {}).then((res) => {
					this.edition = res.data.data.edition;

					this.edition_detail = res.data.data.edition_detail;
					uni.setStorageSync('edition', res.data.data.edition);
					uni.setStorageSync('edition_detail', res.data.data.edition_detail);
				}).catch(() => {})
			}
		}
	}
</script>

<style>
	page {
		width: 100%;
		height: 100%;
		font-family: '微软雅黑';
		background-color: #eee;
		overflow: hidden;
	}

	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 20rpx;
		background-color: #2882d8;
		color: #fff;
		position: absolute;
		top: 0;
		width: 100%;
		height: 160rpx;
		z-index: 10;
		box-sizing: border-box;
	}

	.top-left {
		display: flex;
		flex-shrink: 1;
		align-items: center;
	}

	.top-right {
		font-size: 14px;
		min-height: 80rpx;
		line-height: 80rpx;
		flex-shrink: 0;
	}

	.top-right .iconfont {
		font-family: iconfont;
		font-size: 16px;
		margin-right: 6rpx;
	}

	.logo_img {
		flex-shrink: 0;
		width: 80rpx;
		height: 80rpx;
		margin-right: 20rpx;
	}

	.top-left-info {
		flex-shrink: 1;
		display: flex;
		min-height: 80rpx;
		flex-direction: column;
		font-size: 30rpx;
		justify-content: space-between;
	}

	.shop_name {
		margin-top: 2px;
		font-size: 30rpx;
	}

	.active .tishi {
		font-size: 28rpx;
	}

	.tishi text {
		color: #9c9;
	}

	.wrap {
		height: auto;
		padding: 0;
		margin: 16rpx;
		margin-top: 180rpx;
		width: calc(100% - 32rpx);
		background-color: #fff;
		border-radius: 16rpx;
	}

	.Btn {
		min-height: 130rpx;
		position: relative;
		display: flex;
		margin: 14rpx 30rpx;
		align-items: center;
		border-bottom: 1px solid #d3d3d3;
	}

	.info-icon {
		display: flex;
		margin-right: 25rpx;
	}

	.idcart {
		color: #333 !important;
	}

	.info-icon image {
		width: 56rpx;
		height: 74rpx;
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

	.Btn-body {
		text-align: left;
		flex: 1;
		max-width: 515rpx;
	}

	.rec_empty,
	.sed_empty {
		font-size: 30rpx;
		color: #aaa;
		padding: 30rpx 0 30rpx 0;
	}

	.name-tel {
		display: flex;
		justify-content: space-between;
	}

	.Btn-body .name {
		color: #333;
		font-size: 30rpx;
		line-height: 50rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		max-width: 50%;
	}

	.Btn-body .address {
		color: #666;
		font-size: 25rpx;
		line-height: 35rpx;
		overflow: hidden;
		max-width: 460rpx;
	}

	.Btn-body .company {
		color: #666;
		font-size: 25rpx;
		line-height: 35rpx;
		overflow: hidden;
		max-width: 460rpx;
	}

	.Btn-body .detail {
		color: #666;
		font-size: 25rpx;
		line-height: 35rpx;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		max-width: 460rpx;
	}

	.Btn-body .phone {
		color: #666;
		font-size: 30rpx;
		text-overflow: ellipsis;
		overflow: hidden;
		line-height: 50rpx;
		white-space: nowrap;
	}

	.Btn .Arrow_r {
		font-family: iconfont;
		height: 130rpx;
		line-height: 130rpx;
		font-size: 36rpx;
		padding-left: 32rpx;
		flex-shrink: 0;
		font-weight: 400;
		color: #999;
		flex: 0 1 50rpx;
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
		margin-bottom: 250rpx;
		padding: 0 30rpx;
		font-size: 28rpx;
	}

	.uni-list-cell {
		position: relative;
		display: flex;
		flex-direction: row;
		justify-content: flex-start;
		align-items: center;
		padding: 10rpx 30rpx;
	}

	.show_box text {
		height: 85rpx;
		border: 1rpx solid #eee;
		color: #6d6d6d;
		width: 180rpx;
		line-height: 85rpx;
		text-align: center;
		margin: 15rpx 18rpx;
		border-radius: 5rpx;
	}

	.show_box .checked {
		background-color: #2882d8;
		color: #fff
	}

	.otherSomethingType {
		width: 100%;
		display: flex;
		margin: 0 18rpx;
		height: 85rpx;

	}

	.otherSomething {
		width: 100%;
		border: 1px solid #9e9e9e;
		line-height: 85rpx;
		height: 85rpx !important;
		text-align: center;

	}

	.otherSomethingButton {
		width: 100rpx;
		line-height: 85rpx !important;
		height: 85rpx !important;
		padding: 0 40rpx;
		color: #25b0ef;
		border: 1px solid #abacad;
		border-left: 0px solid;
		text-align: center;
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

	.row {
		display: flex;
		height: 78rpx;
	}

	.more {
		width: 50%;
		text-align: right;
	}

	.cell {
		display: flex;
		align-items: flex-end;
		font-size: 30rpx;
		vertical-align: middle;
		padding: 10rpx;
		transition: all 0.1s linear;
		overflow: hidden;
	}

	.cell .label,
	.cell-full .label {
		font-size: 30rpx;
		color: #333;
		display: inline-block;
		vertical-align: -10rpx;
	}

	.input-2 {
		display: flex;
		flex-wrap: nowrap;
		align-items: flex-end;
	}

	.input-width-s {
		width: 150rpx;
		display: inline-block;
		vertical-align: middle;
		font-size: 34rpx;
		line-height: 30rpx;
		color: #000;
		text-align: center;
		border-bottom: 1px solid #abacad;
	}

	.yewutype {
		width: 200rpx;
	}

	.content {
		overflow: hidden;
		vertical-align: middle;
		/* width: 57%; */
		float: right;
		text-align: center;
	}

	.more-info {
		width: 100%;
		height: 430rpx;
		background: #eee;
		position: absolute;
		bottom: 0;
		left: 0;
		z-index: 20;
	}

	.more-header {
		height: 70rpx;
		width: 100%;
		font-size: 30rpx;
		line-height: 70rpx;
		background: #fff;
	}

	.more-content {
		width: 100%;
		overflow: auto;
		background-color: #EEE;
		box-sizing: border-box;
		opacity: 1
	}

	.confirm {
		position: absolute;
		z-index: 20;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 100%;
		box-sizing: border-box;
		padding: 20rpx;
	}

	.confirm-box {
		width: calc(100% - 80rpx);
		padding: 30rpx 40rpx;
		font-size: 34rpx;
		background-color: #fff;
		border-radius: 10rpx;
	}

	.c_title {
		font-size: 36rpx;
		padding-bottom: 20rpx;
		color: #3c9afd;
		font-weight: 600;
	}

	.c_title_icon {
		font-family: iconfont;
		margin-right: 10rpx;
	}

	.c_content {
		width: 100%;
		padding: 10rpx 0 30rpx;
		border-top: 1rpx solid #3c9afd;
	}

	.btn_box {
		display: flex;
		margin-top: 20rpx;
		justify-content: space-between;
	}

	.c_btn {
		width: 270rpx;
		border-radius: 45rpx;
	}

	.c_btn1 {
		width: 400rpx;
		margin-left: 150rpx;
		color: #fff;
		margin-bottom: 10rpx;
		border-radius: 45rpx;
		background-color: #3c9afd !important;
	}

	.list {
		display: flex;
		padding: 10rpx 0;
		width: 100%;
	}

	.item_name {
		flex-basis: 180rpx;
		flex-shrink: 0
	}

	.item_text {
		width: calc(100% - 180rpx);
	}

	.item_name_tel {
		display: flex;
		justify-content: space-between
	}

	.item_address {
		font-size: 32rpx;
		color: #666
	}

	.sender {
		margin-top: 10rpx;
	}

	.shade {
		position: absolute;
		top: -2rpx;
		left: 0;
		height: 100%;
		width: 100%;
		background: rgba(0, 0, 0, 0.6);
		z-index: 15;
	}

	.more-title-l {
		width: 50%;
		float: left;
		text-align: left;
		padding-left: 30rpx;
		box-sizing: border-box;
	}

	.more-title-r {
		width: 50%;
		float: left;
		text-align: right;
		padding-right: 30rpx;
		box-sizing: border-box;
		color: #1aad19;
		font-size: 34rpx;
	}

	.chooseExpress {
		background-color: #fff;
		border-bottom-right-radius: 16rpx;
		border-bottom-left-radius: 16rpx;
		box-shadow: 3rpx 5rpx 8rpx rgba(0, 0, 0, 0.1);
		padding: 8rpx 25rpx;
		position: relative;
		color: #666;
	}

	.info-else {
		background-color: #fff;
		border-radius: 16rpx;
		box-shadow: 3rpx 5rpx 8rpx rgba(0, 0, 0, 0.1);
		padding: 20rpx 30rpx;
		font-size: 30rpx;
	}

	.message {
		display: flex;
		align-items: center;
	}

	.box-margin {
		margin: 16rpx;
	}

	.ls-title {
		box-sizing: border-box;
		font-size: 24rpx;
		padding: 10rpx 0 0 20rpx;
		color: #333;
	}

	.message-title {
		width: 44px;
	}

	.message input {
		height: 25px;
		line-height: 25px;
		width: 100%;
		color: #333;
		padding: 10rpx;
		min-height: 0;
	}

	.mask-box {
		display: flex;
		position: fixed;
		z-index: 99;
		align-items: center;
		justify-content: center;
		top: 0;
		left: 0;
		background: rgba(0, 0, 0, .7);
		width: 100%;
		height: 100%;
	}

	.tk-container {
		margin-top: -100rpx;
		position: relative;
		padding: 120rpx 36rpx 170rpx;
		margin-bottom: -100rpx;
		border-radius: 10rpx;
		background-color: #fff;
		box-sizing: border-box;
		width: 680rpx;
		max-height: 1000rpx;
	}

	.tk-content {
		max-height: 710rpx;
		width: 620rpx;
		overflow: auto;
	}

	.tk-header {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		line-height: 120rpx;
		text-align: center;
	}

	.tk-footer {
		position: absolute;
		display: flex;
		justify-content: space-around;
		align-items: center;
		bottom: 0;
		left: 0;
		width: 100%;
		height: 170rpx;
	}

	.tk-btn {
		width: 240rpx;
		height: 70rpx;
		line-height: 70rpx;
		text-align: center;
		font-size: 32rpx;
		border-radius: 35rpx;
	}

	.tk-btn-refuse {
		background-color: #ccc;
		color: #666;
	}

	.tk-btn-agree {
		background-color: #2882d8;
		color: #fff;
	}

	.idcardbox {
		min-height: 80rpx
	}

	.idinputbox {
		padding-top: 30rpx;
		font-size: 32rpx;
		font-weight: normal;
	}

	.id-item {
		display: flex;
		align-content: center;
		padding: 30rpx 0;
		border-bottom: 1rpx solid #999
	}

	.id-item-title {
		min-width: 200rpx;
	}

	.bannerBg {
		position: fixed;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: rgba(0, 0, 0, 0.2);
		z-index: 200;
	}

	.bannerWrap {
		position: absolute;
		width: 675rpx;
		height: 600rpx;
		top: calc(50% - 30rpx);
		left: 50%;
		transform: translate(-50%, -50%);
		background-color: white;
		border-radius: 20rpx;
		padding: 40rpx 10rpx 20rpx 10rpx;
	}

	.banner_view {
		height: 250rpx;
		margin: -40rpx -10rpx 20rpx -10rpx;
		border-top-left-radius: 20rpx;
		border-top-right-radius: 20rpx;
	}

	.banner_img {
		height: 250rpx;
		width: 100%;
		border-top-left-radius: 20rpx;
		border-top-right-radius: 20rpx;
	}

	.banner_title {
		height: 64rpx;
		text-align: center;
		width: 100%;
		font-size: 36rpx;
		font-weight: 700;
	}

	.account-title {
		width: 615rpx;
		margin-bottom: 20rpx;
	}

	.account-wrapper {
		position: relative;
		border: 1rpx solid #E3E3E3;
	}

	.account-btn-icon {
		position: absolute;
		bottom: -60rpx;
		right: 45rpx;
		width: 80rpx;
		height: 80rpx;
	}

	.account-btn-icon-img {
		width: 80rpx;
		height: 80rpx;
	}

	.banner_search {
		position: absolute;
		bottom: 30rpx;
		width: 460rpx;
		left: 50%;
		transform: translate(-50%);
		height: 64rpx;
		background-color: #43709c;
		border-radius: 40rpx;
		color: white;
		line-height: 64rpx;
		text-align: center;
		font-size: 30rpx;
	}

	.bannerDelete {
		font-family: iconfont;
		position: absolute;
		width: 60rpx;
		height: 60rpx;
		font-size: 60rpx;
		bottom: -80rpx;
		left: 50%;
		transform: translate(-50%);
		color: white;
	}

	.banner_image {
		width: 204rpx;
		height: 260rpx;
		text-align: center;
		position: relative;
		left: 50%;
		transform: translate(-50%, 0);
		margin-top: 24px;
		margin-bottom: 30px;
	}

	.banner_msg {
		font-size: 24rpx;
		text-align: center;
		color: #999;
		width: 100%;
		height: 100rpx;
		overflow: hidden;
	}

	.bottom {

		position: fixed;
		bottom: 0;
		left: 0;
		display: -webkit-box;
		display: -webkit-flex;
		display: flex;
		height: 110rpx;
		width: 100%;
		background: white;
		line-height: 120rpx;
		color: rgb(140, 140, 140);
		z-index: 1;
		border-top: 0.02mm solid #e8e8e8;

	}

	.bottom-operate {
		height: 84rpx;
		display: flex;
		width: 100%;

	}

	.goHome {
		width: 25%;
		height: 100%;
		text-align: center;
		line-height: 40rpx;
		color: #999;
	}

	.home-icon {
		font-size: 40rpx;
		margin-top: 10rpx;
		text-align: center;
	}

	.home-icon image {
		width: 50rpx;
		height: 50rpx;
	}

	.home-title {
		font-size: 12px;
		line-height: 22rpx;
	}

	.goSearch {
		width: 25%;
		height: 100%;
		text-align: center;
		line-height: 40rpx;
		color: #999;
	}

	.search-icon {
		font-size: 40rpx;
		margin-top: 10rpx;
		text-align: center;
	}

	.search-icon image {
		width: 50rpx;
		height: 50rpx;
	}

	.search-title {
		font-size: 12px;
		line-height: 22rpx;
	}

	.concise-cell-full {
		display: flex;
		align-items: center;
		font-size: 30rpx;
		vertical-align: middle;
		transition: all 0.1s linear;
		overflow: hidden;
		width: 100%;
	}

	.newsubmit {
		color: #fff;
		transition: background 0.1s linear;
		width: 75%;
		height: 80rpx;
		line-height: 80rpx;
		padding: 0 16rpx;
		border-radius: 60rpx;
		background-color: #2882d8;
	}

	.newsubmit:after {
		content: '';
		border: 0 solid white;
		border-radius: 0;
	}

	.button1::after {
		border: none;
	}

	.eps_quantity {
		display: flex;
		align-items: center;
		padding: 10rpx 40rpx 10rpx 30rpx;
		font-size: 30rpx;
		color: #333;
	}

	.sub_print {
		font-size: 30rpx;
		color: #333;

		padding: 10px 40px 10px 0px;
	}

	.sub_print_g {
		display: flex;
	}

	.masks {
		position: absolute;
		background-color: white;
		bottom: 0;
		left: 50%-100rpx;
		right: 50%-100rpx;
	}

	.title {
		margin: 30rpx;
		padding-bottom: 25rpx;
		color: #333;
		border-bottom: 1px solid #e4e4e4;
	}

	.title text {
		font-size: 18rpx;
		color: #aaa;
	}

	.eps_quantity_z {
		display: flex;
		align-items: center;
		padding: 10rpx 40rpx 10rpx 30rpx;
		font-size: 30rpx;
		color: #333;
	}

	.minPopup {
		display: flex;
		align-items: center;
		padding: 25rpx 30rpx;
		border-bottom: 1px solid #e4e4e4;
		white-space: nowrap;

		overflow: auto;
	}

	.logo image {
		width: 40rpx;
		height: 40rpx;
		border-radius: 50%;
		background-color: #333;
	}

	.v-mini-btn {
		display: flex;
		justify-content: center;
		text-align: center;
		margin: 30rpx 0;
	}

	.mini-btn {
		width: 200rpx;

	}

	.mi {
		padding-left: 0.625rem;
	}

	.exress_name {
		font-size: 1rem;
		color: #333;
	}

	.mark_massage {
		font-size: 0.8125rem;
		color: #aaa;
	}

	.r_c {
		position: absolute;
		font-size: 0.8125rem;
		right: 2.5rem;
	}

	.r_c2 {
		position: absolute;
		right: 5px;
	}

	.r_c2 image {
		width: 40rpx;
		height: 40rpx;
		/* border-radius: 50%;
		background-color: #333; */
	}

	.isCheap,
	.isFast {
		border-top-left-radius: 9px;
		border-top-right-radius: 9px;
		border-bottom-right-radius: 9px;
		display: inline-block;
		padding: 2px 8px;
		text-align: center;
		line-height: 14px;
		background: rgb(129, 211, 248);
		color: #fff;
		font-size: 12px;
	}

	.isFast_color {
		background: rgb(250, 155, 185);
	}
</style>

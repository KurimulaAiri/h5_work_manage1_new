<template>
	<view>
		<view class="tit">自有月结：已和快递公司签订月结协议，可通过绑定月结账号下单</view>

		<view class="tbr_box">
			<view class="tbr_item" :class="DataCategories == 1  ? 'active' : '' " @click="DataCategories = 1">快递</view>
			<view class="tbr_item" :class="DataCategories == 2  ? 'active' : '' " @click="DataCategories = 2">快运</view>
		</view>

		<!-- 循环快递 - 快运 -->
		<view class="Setexp_items">
			<view class="Setexp_item" v-for="(item,index) in expressList" :key='index'
				v-if="(item.categories == DataCategories ) && (item.shipper_code != 'JD')">
				<view class="Setexp_item_top">
					<view class="name_img">
						<image class="Setexp_item_img" :src="item.personal_logo" mode=""></image>
						<view class="name">{{item.eps_name}}</view>
					</view>
					<view class="checkbox" @click="doShowSet(item,index)">
						<img src="../../static/images/checked0.png" v-if="item.checked == false"></image>
						<img src="../../static/images/checked1.png" v-else></image>

					</view>
				</view>
				<view class="Setexp_item_line" v-if="item.site"></view>
				<view class="Setexp_item_bottom" v-if="item.site && item.pickUp">
					<view class="bottom_msg">
						<view class="bottom_msg_item">
							<view class="msg_name">网点名称 </view>
							<view class="msg_news">{{item.site}}</view>
						</view>
						<!-- EMS -->
						<view v-if="item.shipper_code == 'EMS' ">
							<view class="bottom_msg_item">
								<view class="msg_name">大客户代码</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">密码</view>
								<view class="msg_news">{{item.app_key}}</view>
							</view>
						</view>
						<!-- EMS -->

						<!-- 中通速递 -->
						<view v-if="item.shipper_code == 'ZTO' ">
							<view class="bottom_msg_item">
								<view class="msg_name">客户账号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">接口密码</view>
								<view class="msg_news">{{item.app_key}}</view>
							</view>
						</view>
						<!-- 中通速递 -->

						<!-- 中通快运 -->
						<view v-if="item.shipper_code == 'ZTOKY' ">
							<view class="bottom_msg_item">
								<view class="msg_name">商家CP</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">商户秘钥</view>
								<view class="msg_news">{{item.app_key}}</view>
							</view>
						</view>
						<!-- 中通快运 -->

						<!-- 圆通速递 -->
						<view v-if="item.shipper_code == 'YTO' ">
							<view class="bottom_msg_item">
								<view class="msg_name">商家代码</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">秘钥串</view>
								<view class="msg_news">{{item.app_key}}</view>
							</view>
						</view>
						<!-- 圆通速递 -->

						<!-- 极兔快递 -->
						<view v-if="item.shipper_code == 'JTSD' ">
							<view class="bottom_msg_item">
								<view class="msg_name">客户编号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">密码</view>
								<view class="msg_news">{{item.app_key}}</view>
							</view>
						</view>
						<!-- 极兔快递 -->

						<!-- 申通 -->
						<view v-if="item.shipper_code == 'STO' ">
							<view class="bottom_msg_item">
								<view class="msg_name">网点编码</view>
								<view class="msg_news">{{item.site_code}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">客户编码</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">电子面单密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">月结客户编码</view>
								<view class="msg_news">{{item.month_code}}</view>
							</view>
						</view>
						<!-- 申通 -->

						<!-- 百世汇通 -->
						<view v-if="item.shipper_code == 'HTKY' ">
							<view class="bottom_msg_item">
								<view class="msg_name">站点账户</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">站点密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 百世汇通 -->

						<!-- 邮政包裹 -->
						<view v-if="item.shipper_code == 'YZPY' ">
							<view class="bottom_msg_item">
								<view class="msg_name">大客户代码</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 邮政包裹 -->

						<!-- 韵达快递 - 韵达快运 -->
						<view v-if="item.shipper_code == 'YD' || item.shipper_code == 'YDKY' ">
							<view class="bottom_msg_item">
								<view class="msg_name">客户ID</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">接口联调密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 韵达快递 -韵达快运 -->

						<!-- 顺丰速运 -->
						<view class="bottom_msg_item" v-if="item.shipper_code == 'SF' ">
							<view class="msg_name">月结卡号</view>
							<view class="msg_news">{{item.app_id}} </view>
						</view>
						<!-- 顺丰速运 -->

						<!-- 德邦快递 -->
						<view v-if="item.shipper_code == 'DBL' ">
							<view class="bottom_msg_item">
								<view class="msg_name">面单账号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">面单密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 德邦快递 -->

						<!-- 德邦快运 -->
						<view class="bottom_msg_item" v-if="item.shipper_code == 'DBLKY' ">
							<view class="msg_name">客户编码</view>
							<view class="msg_news">{{item.app_id}} </view>
						</view>
						<!-- 德邦快运 -->

						<!-- 跨越快运 -->
						<view v-if="item.shipper_code == 'KYE' ">
							<view class="bottom_msg_item">
								<view class="msg_name">面单账号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">面单密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 跨越快运 -->

						<!-- 百世快运 -->
						<view v-if="item.shipper_code == 'BTWL' ">
							<view class="bottom_msg_item">
								<view class="msg_name">商家账户</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">账户密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 百世快运 -->


						<!-- 天地华宇 -->
						<view v-if="item.shipper_code == 'HOAU' ">
							<view class="bottom_msg_item">
								<view class="msg_name">网点编号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">网点代码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 天地华宇 -->

						<!-- 安能快运-->
						<view v-if="item.shipper_code == 'ANKY' ">
							<view class="bottom_msg_item">
								<view class="msg_name">客户编号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">客户密钥</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 安能快运 -->

						<!-- 速尔快递-->
						<view v-if="item.shipper_code == 'SURE' ">
							<view class="bottom_msg_item">
								<view class="msg_name">网点编号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">客户编号</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">取件员编号</view>
								<view class="msg_news">{{item.month_code}} </view>
							</view>
						</view>
						<!-- 速尔快递 -->

						<!-- 优速快递-->
						<view v-if="item.shipper_code == 'UC' ">
							<view class="bottom_msg_item">
								<view class="msg_name">面单账号</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">面单密码</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>
						<!-- 优速快递 -->

						<!-- 壹米滴答-->

						<view v-if="item.shipper_code == 'YMDD' ">
							<view class="bottom_msg_item">
								<view class="msg_name">商家id</view>
								<view class="msg_news">{{item.app_id}} </view>
							</view>
							<view class="bottom_msg_item">
								<view class="msg_name">订购申请id</view>
								<view class="msg_news">{{item.app_key}} </view>
							</view>
						</view>

						<!-- 壹米滴答 -->

						<!-- 京东快递-->
						<view class="bottom_msg_item" v-if="item.shipper_code == 'JD' ">
							<view class="msg_name">商家编码</view>
							<view class="msg_news">{{item.app_id}} </view>
						</view>
						<!-- 京东快递 -->


					</view>
				</view>
				<view class="Setexp_item_do" v-if="item.site">
					<view class="do_item" @click="editSetMsg(item,index)">
						<text class="icon">&#xe9ef;</text><text>编辑</text>
					</view>
					<view class="do_item" @click="changePick(item)">
						<text>{{item.pickUp ? '收起' : '展开'}}</text>
						<text class="icon">{{item.pickUp ? '&#xe9f5;' : '&#xe9f0;'}}</text>
					</view>
				</view>


			</view>

		</view>
		<!-- 循环快递 -->


		<!-- 弹出填写 -->
		<template>
			<e-modal :visible.sync="showSet" @cancel="closeSet">
				<form class="Set-form">

					<view class="Set_title">
						{{temporaryItem.eps_name}}
						<text class="closeIcon" @click.stop="closeSet()">&#xe9ee;</text>
					</view>
					<view class="Set_item">
						<view class="title"><text style="color: red;">*</text>网点名称</view>
						<input class="set-input" v-model="temporaryItem.site" placeholder='输入网点信息，便于区分'
							placeholder-class="placeholder"></input>
					</view>

					<!-- EMS -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'EMS' ">
						<view class="Set_item">
							<view class="title">大客户代码</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='大客户代码，联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title">密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='大客户密码，联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- EMS -->


					<!-- 中通速递 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'ZTO' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户账号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入客户账号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>接口密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入接口密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 中通速递 -->

					<!-- 中通快运 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'ZTOKY' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>商家CP</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入商家CP，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>商户秘钥</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入商户秘钥，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 中通快运 -->

					<!-- 圆通速递 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'YTO' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>商家代码</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入商家代码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>秘钥串</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入秘钥串，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 圆通速递 -->


					<!-- 极兔快递 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'JTSD' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户编号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入客户编号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 极兔快递 -->


					<!-- 申通快递 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'STO' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>网点编码</view>
							<input class="set-input" v-model="temporaryItem.site_code" placeholder='请输入网点编码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户编码</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入客户编号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>电子面单密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入电子面单密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>月结客户编码</view>
							<input class="set-input" v-model="temporaryItem.month_code" placeholder='请输入月结客户编码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 申通快递 -->

					<!-- 百世汇通 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'HTKY' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>站点账户</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入站点账户，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>站点密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入站点密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 百世汇通 -->


					<!-- 邮政包裹 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'YZPY' ">
						<view class="Set_item">
							<view class="title">大客户代码</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入大客户代码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title">密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 邮政包裹 -->


					<!-- 韵达快递 - 韵达快运-->
					<view class="pd_shipper_code"
						v-if="temporaryItem.shipper_code == 'YD' || temporaryItem.shipper_code == 'YDKY' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户ID</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入客户ID，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>接口联调密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入接口联调密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 韵达快递 - 韵达快运-->



					<!-- 顺丰速运 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'SF' ">
						<view class="Set_item">
							<view class="title">月结卡号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入月结卡号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>

					</view>
					<!-- 顺丰速运 -->


					<!-- 德邦快递 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'DBL' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>面单账号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入面单账号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>面单密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入面单密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 德邦快递 -->



					<!-- 德邦快运 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'DBLKY' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户编码</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入客户编码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 德邦快运 -->


					<!-- 跨越快运 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'KYE' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>面单账号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入面单账号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>面单密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入面单密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 跨越快运 -->


					<!-- 百世快运 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'BTWL' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>商家账户</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入商家账户，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>账户密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入账户密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 百世快运 -->


					<!-- 天地华宇 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'HOAU' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>网点编号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入网点编号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>网点代码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入网点代码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 天地华宇 -->


					<!-- 安能 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'ANKY' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户编号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入客户编号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户密钥</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入客户密钥，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 安能 -->


					<!-- 速尔 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'SURE' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>网点编号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入网点编号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>客户编号</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入客户编号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>取件员编号</view>
							<input class="set-input" v-model="temporaryItem.month_code" placeholder='请输入客取件员编号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 速尔 -->


					<!-- 优速快递 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'UC' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>面单账号</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入面单账号，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>面单密码</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入面单密码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 优速快递 -->


					<!-- 壹米滴答 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'YMDD' ">
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>商家id</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入商家id，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
						<view class="Set_item">
							<view class="title"><text style="color: red;">*</text>订购申请id</view>
							<input class="set-input" v-model="temporaryItem.app_key" placeholder='请输入订购申请id，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 壹米滴答 -->


					<!-- 京东 -->
					<view class="pd_shipper_code" v-if="temporaryItem.shipper_code == 'JD' ">
						<view class="Set_item">
							<view class="title">商家编码</view>
							<input class="set-input" v-model="temporaryItem.app_id" placeholder='请输入商家编码，可联系网点提供'
								placeholder-class="placeholder"></input>
						</view>
					</view>
					<!-- 京东 -->
					<view class="doSet" @click="doSetMsg()">
						确定
					</view>
				</form>
			</e-modal>
		</template>
		<!-- 弹出填写 -->

		<!-- 月结账号弹出框- showHaveMouth -->
		<template>
			<e-modal :visible.sync="showHaveMouth" @cancel="showHaveMouth = false" width="680rpx">
				<view class="mouth_box">
					<view class="mouth_title">
						温馨提示
						<text class="closeIcon" @click.stop="showHaveMouth = false">&#xe9ee;</text>
					</view>
					<view class="mouth_msg">您的账号：{{userInfo.id}}</view>
					<!-- <view class="mouth_msg">初始密码：123456</view> -->
					<view class="mouth_msg">当前套餐：{{userInfo.name}}</view>
					<view class="mouth_msg">到期时间：{{userInfo.expired_time}}</view>
					<view class="mouth_btn1" @click.stop="showHaveMouth = false">
						我知道了
					</view>
				</view>


			</e-modal>
		</template>
		<!-- 跳过-保存 -->
		<view class="next_box">
			<button class="next_2" @click="goNext('no');Event_track('3')" :disabled="cantBtn">
				跳过
			</button>
			<button class="next" @click="goNext('yes');Event_track('4')" :disabled="cantBtn">
				保存
			</button>
		</view>
		<!--跳过- 保存 -->

	</view>
</template>

<script>
	import Http from '../../static/utils/http.js';
	export default {
		onLoad: function(options) {
			if (options.source == 'webRegister') {
				this.ExpMaxnumber = 100
				this.webRegister = true
			} else {
				this.userInfo = uni.getStorageSync('userInfo')
				this.showHaveMouth = true
				if (this.userInfo.express_company_num_limit_type == 2) {
					this.ExpMaxnumber = this.userInfo.express_company_num_limit
					console.log('this.ExpMaxnumber', this.ExpMaxnumber)
				} else {
					this.ExpMaxnumber = 100
				}
			}


		},
		onShow: function() {
			//获取分享寄件参数
			this.getSetData()
			//重置
			this.getSelectExpress()
			this.cantBtn = false
			this.temporaryItem = {}
		},

		data() {
			return {
				webRegister: false,
				showHaveMouth: false, //展示设置完月结快递的弹框	
				userInfo: {},
				DataCategories: '1', // 1 快递 2 快运
				expressList: [], //快递公司列表
				showSet: false, //输入信息弹框
				temporaryItem: {}, //临时数据
				cantBtn: false, //防止多次点击提交
				SetData: '', //分享寄件中设置的参数 获取id
				ExpMaxnumber: '', //快递上限数
				Exptotal: 0, //快递已添加数


			}
		},
		methods: {
			//记录点击
			Event_track(num) {
				//点击位置，1我没有账号，2我已有账号，3跳过，4保存，5搜索框，6小人，7寄件点显示，8私人寄件，9问题反馈，10我的包裹
				Http.get('event_tracking', {
					openid: uni.getStorageSync('openid'),
					position: num
				}).then((res) => {
					if (res.data.success) {
						console.log(res.data.data)
					}
				})
			},
			//保存 ---- 跳转前提交快递
			goNext(str) {
				var root = this
				root.cantBtn = true
				console.log(str)

				//选择跳过或者保存
				if (str == 'no') {
					root.SetNoMonth_select() //跳过 优惠寄
				} else {
					root.SetMonth_select() //保存 月结
					uni.showLoading({
						title: '添加中'
					});
					for (let i = 0; i < root.expressList.length; i++) {
						if (root.expressList[i].checked === true) {
							root.Exptotal++
						}

					}
					console.log('root.Exptotal', root.Exptotal)
					if (root.Exptotal <= 0) {
						uni.showModal({
							title: '提示',
							content: '请填写快递公司信息',
							showCancel: false,
							confirmText: '我知道了',
							success: (res) => {

							}
						});
						uni.hideLoading()
						root.cantBtn = false
						return
					}

					for (let i = 0; i < root.expressList.length; i++) {
						if (root.expressList[i].checked === true) {
							console.log('=====', root.expressList[i])
							root.addConfig(root.expressList[i])
						}
						//最后一个数组后 进入下一步
						if (i == root.expressList.length - 1) {
							this.toUrl()
						}
					}

				}


			},
			//设置 month_select   0  两个都显示   1 月结   2优惠寄   为 2 只显示优惠寄
			SetNoMonth_select() {
				Http.put('wxa_pic', {
					id: this.SetData.id,
					month_select: 2,
					print_enable: 3,
				}).then((res) => {
					if (res.data.success) {
						this.toUrl()
					}
				}).catch(() => {

				});
			},
			toUrl() {
				if (this.webRegister) {
					uni.navigateTo({
						url: './ready_go?type=1' //type==1来自注册跳转
					})
				} else {
					window.location.href =
						`${uni.getStorageSync('domain')}/h5_send_work/#/pages/express/express?state=${uni.getStorageSync('sceneFirst')}&sceneFirst=${uni.getStorageSync('sceneFirst')}&is_admin=${uni.getStorageSync('is_admin')}&openid=${uni.getStorageSync('openid')}&timestamp=${Date.now()}`;

				}
			},
			//获取分享寄件中设置的参数 
			getSetData() {
				Http.get('wxa_pic').then((res) => {
					if (res.data.success) {
						this.SetData = res.data.data
						//前端设置默认为显示优惠寄
						Http.put('wxa_pic', {
							id: this.SetData.id,
							month_select: 2,
							print_enable: 3,
						}).then((res) => {}).catch(() => {});
					}
				}).catch(() => {

				});
			},

			//设置 month_select   0  两个都显示   1 月结   2优惠寄   为 1 只显示月结
			SetMonth_select() {
				Http.put('wxa_pic', {
					id: this.SetData.id,
					month_select: 1,
					print_enable: 3,
				}).then((res) => {
					if (res.data.success) {
						console.log('设置 month_select  为 1 月结')
					}
				}).catch(() => {

				});
			},

			// 确认添加快递公司
			addConfig(item) {
				var root = this
				const para = {
					site: item.site,
					shipper_code: item.shipper_code,
					seq: 0,
					app_id: item.app_id ? item.app_id : '',
					app_key: item.app_key ? item.app_key : '',
					month_code: item.month_code ? item.month_code : '',
					account_type: 0,
					site_code: item.site_code ? item.site_code : '',
				};
				if (item.shipper_code == 'JD') {
					para.tmpl_id = 55 //京东两联100*113
				} else {
					para.tmpl_id = 85 //通用一联单76*130 
				}
				Http.post('/expressconfig', para).then((res) => {
					if (res.data.success) {

						uni.showToast({
							title: '添加成功',
							icon: 'none',
							duration: 5000
						})
					} else {
						uni.showToast({
							title: res.data.message,
							icon: 'none',
							duration: 2000
						})
					}
				}).catch(() => {});
			},


			// 获取快递公司
			getSelectExpress() {
				uni.showLoading({
					title: '加载中'
				});
				Http.get('epscompany').then((res) => {
					if (res.data.success) {

						res.data.data.forEach(item => {
							item.checked = false
						})
						this.expressList = res.data.data;
						uni.hideLoading();
					}
				});
			},

			//选中快递公司添加信息
			doShowSet(item, index) {
				var root = this
				console.log("item,index", item, index, item.site)
				//先判断选择的快递是不是已经大于快递最大值
				var total = 0;
				for (var i = root.expressList.length - 1; i >= 0; i--) {
					root.expressList[i].checked == true ? total++ : ''
				}


				if (root.ExpMaxnumber <= total && item.checked == false) {
					console.log('到达最大个数')
					uni.showModal({
						title: '提示',
						content: root.userInfo.name + '套餐仅支持' + root.ExpMaxnumber + '家快递公司',
						showCancel: false,
						confirmText: '我知道了',
						success: (res) => {
							root.expressList[index].checked = false
						}
					});
					return
				} else {
					if (item.checked) { //选中改为未选择
						item.checked = false
					} else { //未选择改为选中 
						item.checked = true
						if (item.site == undefined) { //没有添加过信息打开填写
							root.showSet = true
							root.temporaryItem = {} // 置空临时数组--防止保留之前数据
							root.temporaryItem.ExpressIndex = index
							root.temporaryItem.eps_name = item.eps_name
							root.temporaryItem.shipper_code = item.shipper_code
							console.log('root.temporaryItem------', root.temporaryItem)
						}
					}
				}






			},
			//关闭弹框
			closeSet() {
				var root = this
				var ExpressItem = root.expressList[root.temporaryItem.ExpressIndex]
				ExpressItem.checked = false //取消选择
				root.showSet = false //关闭弹窗
				root.temporaryItem = {} // 置空临时数组
			},

			// 编辑快递信息 
			editSetMsg(item, index) {
				var root = this
				root.SetState = 'edit' //修改状态
				root.temporaryItem = item
				root.temporaryItem.ExpressIndex = index
				root.showSet = true //打开弹窗
			},

			//填写快递信息 
			doSetMsg() {
				var root = this

				if (root.temporaryItem.site == '' || root.temporaryItem.site == undefined) {
					uni.showToast({
						title: '请输入网点名称!',
						icon: 'none',
						duration: 2000
					})
					return;
				}

				// 中通速递
				if (root.temporaryItem.shipper_code == 'ZTO') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入客户账号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入接口密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 中通快运
				if (root.temporaryItem.shipper_code == 'ZTOKY') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入商家CP，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入商户秘钥，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 圆通速递
				if (root.temporaryItem.shipper_code == 'YTO') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入商家代码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入秘钥串，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 极兔快递
				if (root.temporaryItem.shipper_code == 'JTSD') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入客户编号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 申通
				if (root.temporaryItem.shipper_code == 'STO') {
					if (root.temporaryItem.site_code == '' || root.temporaryItem.site_code == undefined) {
						uni.showToast({
							title: '请输入网点编码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入客户编号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入电子面单密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.month_code == '' || root.temporaryItem.month_code == undefined) {
						uni.showToast({
							title: '请输入月结客户编码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 百世汇通
				if (root.temporaryItem.shipper_code == 'HTKY') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入站点账户，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入站点密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 韵达快递 --- 韵达快运
				if (root.temporaryItem.shipper_code == 'YD' || root.temporaryItem.shipper_code == 'YDKY') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入客户ID，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入接口联调密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 德邦快递
				if (root.temporaryItem.shipper_code == 'DBL') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入面单账号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入面单密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 德邦快运
				if (root.temporaryItem.shipper_code == 'DBLKY') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入客户编码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 跨越快运
				if (root.temporaryItem.shipper_code == 'KYE') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入面单账号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入面单密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}


				// 百世快运
				if (root.temporaryItem.shipper_code == 'BTWL') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入商家账户，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入账户密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}


				// 天地华宇
				if (root.temporaryItem.shipper_code == 'HOAU') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入网点编号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入网点代码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}


				// 安能
				if (root.temporaryItem.shipper_code == 'ANKY') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入客户编号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入客户密钥，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 速尔
				if (root.temporaryItem.shipper_code == 'SURE') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入网点编号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入客户编号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.month_code == '' || root.temporaryItem.month_code == undefined) {
						uni.showToast({
							title: '请输入取件员编号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 优速快递
				if (root.temporaryItem.shipper_code == 'UC') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入面单账号，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入面单密码，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}

				// 壹米滴答
				if (root.temporaryItem.shipper_code == 'YMDD') {
					if (root.temporaryItem.app_id == '' || root.temporaryItem.app_id == undefined) {
						uni.showToast({
							title: '请输入商家id，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
					if (root.temporaryItem.app_key == '' || root.temporaryItem.app_key == undefined) {
						uni.showToast({
							title: '请输入订购申请id，可联系网点提供!',
							icon: 'none',
							duration: 2000
						})
						return;
					}
				}


				var ExpressItem = root.expressList[root.temporaryItem.ExpressIndex]
				root.$set(ExpressItem, 'site', root.temporaryItem.site)
				root.$set(ExpressItem, 'app_id', root.temporaryItem.app_id)
				root.$set(ExpressItem, 'app_key', root.temporaryItem.app_key)
				root.$set(ExpressItem, 'site_code', root.temporaryItem.site_code)
				root.$set(ExpressItem, 'month_code', root.temporaryItem.month_code)
				root.$set(ExpressItem, 'pickUp', false) //展开收起开关
				console.log('root.temporaryItem------', root.temporaryItem, ExpressItem, root.temporaryItem.app_key)
				root.showSet = false //关闭弹窗
				root.temporaryItem = {} // 置空临时数组
			},

			// 展开收起
			changePick(item) {
				if (item.pickUp) {
					item.pickUp = false
				} else {
					item.pickUp = true
				}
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
	}

	.tit {
		width: 750rpx;
		height: 60rpx;
		background: rgba(40, 130, 216, 0.1);
		font-size: 24rpx;
		color: #2882d8;
		line-height: 60rpx;
		text-align: center;
	}

	.tbr_box {
		width: 750rpx;
		height: 80rpx;
		background-color: #ffffff;
		font-size: 30rpx;
		color: #333333;
		font-weight: bold;
		display: flex;
		justify-content: space-around;
		align-items: center;
	}

	.tbr_item {
		padding-bottom: 8rpx;
	}

	.tbr_item.active {
		color: #2882d8;
		border-bottom: 5rpx solid #2882d8;
	}

	.Setexp_items {
		width: 700rpx;
		margin: 20rpx auto;
		padding-bottom: 160rpx;

	}

	.Setexp_item {
		width: 700rpx;
		height: auto;
		background-color: #ffffff;
		border-radius: 20rpx;
		margin-bottom: 20rpx;
	}

	.Setexp_item_top {
		display: flex;
		justify-content: space-between;
		align-items: center;
		box-sizing: border-box;
		padding: 18rpx 30rpx;
	}

	.name_img {
		display: flex;
		align-items: center;
	}

	.Setexp_item_img {
		width: 56rpx;
		height: 56rpx;
		margin-right: 20rpx;
	}

	.name {
		font-size: 30rpx;
		font-weight: bold;
		color: #333333;
	}

	.Setexp_item_line {
		width: 700rpx;
		height: 2rpx;
		background-color: #e2e2e2;
	}

	.bottom_msg {
		width: 640rpx;
		background-color: #f5f5f5;
		margin: 0 auto;
	}

	.bottom_msg_item {
		width: 640rpx;
		height: 80rpx;
		font-size: 28rpx;
		color: #333333;
		display: flex;
		align-items: center;
		justify-content: space-between;
		border-bottom: 2rpx solid #e2e2e2;
		padding: 0 70rpx;
		box-sizing: border-box;
	}

	.bottom_msg_item:last-child {
		border: none;
	}

	.Setexp_item_do {
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 28rpx;
		color: #2882d8;
		height: 80rpx;
		padding: 0 130rpx;
	}

	.icon {
		font-family: iconfont;
		font-size: 30rpx;
		color: #2882d8;
		padding: 0 6rpx;
		vertical-align: unset;
	}

	.next_box {
		position: fixed;
		width: 100%;
		bottom: 40rpx;
		display: flex;
		justify-content: space-evenly;
	}

	.next {
		position: fixed;
		width: 360rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		left: 195rpx;
		bottom: 40rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		color: #ffffff;
		margin: 0;
	}

	.next_2 {
		width: 160rpx;
		height: 80rpx;
		background-color: #ffffff;
		border-radius: 20rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		color: #2882d8;
		border: 1px solid #2882d8;
		margin: 0;
	}

	.next_2::after {
		border: none;
	}

	.Set_title {
		font-size: 36rpx;
		line-height: 62rpx;
		color: #282c32;
		font-weight: bold;
		text-align: center;
		padding: 20rpx;
		position: relative;
	}

	.closeIcon {
		font-family: iconfont;
		font-size: 30rpx;
		color: #999999;
		position: absolute;
		right: 30rpx;
	}

	.Set_item {
		display: flex;
		align-items: center;
		justify-content: space-between;
		width: 600rpx;
		height: 80rpx;
		background-color: #ffffff;
		margin: 0 40rpx;
		font-size: 28rpx;
		color: #333333;
		border-bottom: 2rpx solid #e2e2e2;
	}

	.set-input {
		font-size: 28rpx;
		color: #333333;
		width: 70%;
	}

	.doSet {
		width: 360rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		left: 195rpx;
		bottom: 40rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		color: #ffffff;
		font-weight: bold;
		margin: 40rpx auto;
	}

	.Setexp_item_bottom {
		margin-top: 20rpx;
	}

	.checkbox img {
		width: 34rpx;
		height: 34rpx;
	}


	.mouth_title {
		font-size: 36rpx;
		line-height: 62rpx;
		color: #282c32;
		font-weight: bold;
		text-align: center;
		padding: 20rpx;
		position: relative;
	}

	.closeIcon {
		font-family: iconfont;
		font-size: 30rpx;
		color: #999999;
		position: absolute;
		right: 30rpx;
	}

	.mouth_msg {
		color: #333333;
		font-size: 28rpx;
		text-align: left;
		margin-left: 100rpx;
		margin-bottom: 10rpx;
	}

	.mouth_msg2 {
		color: #333333;
		font-size: 28rpx;
		text-align: center;
		margin: 0 20rpx;
		margin-bottom: 10rpx;
	}

	.mouth_msg2 a {
		color: #333333;
		text-decoration: none;
	}

	.mouth_btn1 {
		width: 360rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		color: #ffffff;
		font-weight: bold;
		margin: 40rpx auto;
	}

	.mouth_btn1 a {
		color: #ffffff;
		text-decoration: none;
	}

	.btn_box {
		display: flex;
		justify-content: space-around;
	}

	.mouth_btn2 {
		width: 250rpx;
		height: 80rpx;
		background-color: #2882d8;
		border-radius: 20rpx;
		text-align: center;
		line-height: 80rpx;
		font-size: 30rpx;
		color: #ffffff;
		font-weight: bold;
		margin: 40rpx 0;
	}

	.mouth_btn3 {
		background-color: #dddddd;
	}
</style>
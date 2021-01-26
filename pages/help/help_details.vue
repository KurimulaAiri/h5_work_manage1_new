
/**
* @Company 厦门流通宝科技有限公司
* @author jzm
* @date 2020/12/09
* @Description:问题详情
*/
<template>
	<view>
		<view class="body_item">
		  <view class="title">{{showList.title}}</view>
		 <view  v-for="item in showList.answer" >
		   <view class="answer">{{item.content}}</view>
		  <view v-for="item in item.src"  style="width: 100%; text-align: center;">
		     <image :src="item.url"  mode="widthFix" style="margin-top: 20rpx;"></image>
		   </view>
		  </view>
		</view>
		
		
		
	</view>
</template>

<script>
	import Http from '../../static/utils/http.js'
	import bottomProducer from '../../compomets/bottom-producer/bottom-producer.vue';
	export default {
		components: {
			bottomProducer
		},
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show');
			
		},
		onLoad: function(options) {
				this.showList = this.list[options.id - 1];
			     console.log('IDIDID',options.id);
		},
		data() {
			return {
			
			 list: [{
			      id: '1',
			      title: '什么是快递猫寄件助手？',
			      answer: [{
			        content: '快递猫寄件助手是一款自助下单寄件的软件，商家或企业分享其寄件码，消费者或员工通过微信/支付宝扫码即可自助下单，寄件信息智能识别，支持电子面单，无需手写单，可自主查询物流信息，查看寄件记录。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe1.png'
			        },{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe1-2.png'
			        }],
			      }]
			    },{
			      id: '2',
			      title: '怎么寄快递？',
			      answer: [{
			        content: '方法一：如果您有合作的快递员/快递公司，并且使用快递猫平台生成寄件二维码，可联系提供寄件二维码或分享寄件小程序后再下单。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe2.png'
			        }],
			      },{
			        content: '个人寄件，找不到快递员或快递公司，请关注微信公众号【快递猫】-->【我的】-->【寄快递】进入寄件页面选择快递公司下单并提交。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe2-2.png'
			        },{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe2-3.png'
			        },
					],
			      }]
			    },{
			      id: '3',
			      title: '可以寄宠物吗？',
			      answer: [{
			        content: '不可以的，快递猫平台是提供寄件打单软件技术服务的，寄宠物要联系专门的宠物托运公司。',
			        src:'',
			      }],			    
			    },{
			      id: '4',
			      title: '查快递',
			      answer: [{
			        content: '通过【快递猫寄件助手】小程序下单的，点击【查快递】-->【我的包裹】找到已提交的订单进入详情页面可查询物流。若提示无物流进展可能是未发货或物流延迟，建议进入快递公司官网查询；物流长时间不更新请联系商家或快递公司核实情况。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe4.png'
			        },{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe4-1.png'
			        }],
			      }]
			    },{
			      id: '5',
			      title: '寄件信息填写错误怎么办？',
			      answer: [{
			        content: '若下单成功并生成运单号，系统已经将寄件信息传给快递公司，需要联系快递公司修改。',
			        src: ''
			      }]
			    },{
			      id: '6',
			      title: '下单后不寄了怎么取消？',
			      answer: [{
			        content: '【查包裹】-->【我的包裹】找到订单，点击【取消订单】按钮即可；没有则不支持取消，可主动联系快递员取消揽件。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe6.png'
			        }],
			      }]
			    },{
			      id: '7',
			      title: '进入快递猫寄件助手下单提示“您未扫描二维码”。',
			      answer: [{
			        content: '',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe7.png'
			        }],
			      },{
			        content: '①没有扫描快递猫账号生成的寄件二维码，直接进入小程序“快递猫寄件助手”无法下单；',
			        src: ''
			      },{
			        content: '②若之前已扫描过寄件二维码，提示该内容由于该账号设置了“强制扫码”，请重新扫码。',
			        src: ''
			      }]
			    },{
			      id: '8',
			      title: '快递运费查询',
			      answer: [{
			        content: '每个快递公司产品类型和支付方式不同，收费标准也不一样，请在快递公司官网查询报价。',
			        src: '',
			      }]
			    },{
			      id: '9',
			      title: '为什么寄件助手的下单页面不一样？',
			      answer: [{
			        content: '由于【快递猫通用版】-->【分享寄件】或【递小宝】-->【寄件助手】设置的寄件模式不同，所以下单页面也不同',
			        src: '',
			      },{
			        content: '【寄件模式】包括正常模式、包邮模式、简洁模式、企业模式、政务模式、保单模式。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe9.png'
			        }],
			      }]
			    },{
			      id: '10',
			      title: '同样的寄件信息可以重复下单吗？',
			      answer: [{
			        content: '可以的，点击【查包裹】-->【我的包裹】找到该订单点击【再来一单】。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe10.png'
			        }],
			      }]
			    },{
			      id: '11',
			      title: '扫码打印怎么使用？',
			      answer: [{
			        content: '①【快递猫通用版】-->【分享寄件】-->【提交打印】-->【下单后扫码打印】-->【保存】',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe11.png'
			        }],
			      },{
			        content: '②【递小宝】-->【打印机】-->【云打印机】-->【打印设置】-->【打印时机】-->【下单后扫码打印】',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe11-2.png'
			        }],
			      },{
			        content: '打印方法：',
			        src: ""
			      },{
			        content: '扫码下单提交-->扫码打印快递单-->生成二维码-->将二维码放置打印机读头上识别打印。（仅支持KDM1200系列）',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe11-3.png'
			        }],
			      }]
			    },{
			      id: '12',
			      title: '寄件信息可以智能解析吗？',
			      answer: [{
			        content: '可以复制寄、收件信息粘贴到地址栏；也支持图片解析和语音识别。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe12.png'
			        }],
			      }]
			    },{
			      id: '13',
			      title: '怎么分享该订单的物流信息？',
			      answer: [{
			        content: '【查包裹】-->【我的包裹】-->【查看订单】-->点击右上角【分享】图标，将该订单物流信息分享给好友，好友收到后也可以通过小程序【快递猫寄件助手】查看到物流信息。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe13.png'
			        }],
			      }]
			    },{
			      id: '14',
			      title: '可以查询其他平台下单的物流信息吗？',
			      answer: [{
			        content: '可以的，只要输入单号也可以查询。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe14.png'
			        }],
			      }]
			    },{
			      id: '15',
			      title: '如何切换快递公司下单？',
			      answer: [{
			        content: '【快递猫寄件助手】小程序下单的前提是扫描寄件二维码关联，寄件二维码是由公司或商家快递猫账号生成的，如果该公司或商家有合作多家快递，则可以在账号里添加配置好，下单时才能体现和选择；不能直接在【快递猫寄件助手】中切换。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe15.png'
			        }],
			      }]
			    },{
			      id: '16',
			      title: '我是游客，之前在旅游门店买了特产，怎么复购？',
			      answer: [{
			        content: '上次购买特产时，通过扫描店铺的寄件二维码自助下单和打印，小程序仍保存寄件信息，可进入微信小程序【快递猫寄件助手】-->【查包裹】-->【我的包裹】查询寄件人联系方式找到商家，或通过商家公众号等方式联系复购。',
			        src: ''
			      }]
			    },{
			      id: '17',
			      title: '快递公司客服电话？',
			      answer: [{
			        content: '中国邮政速递物流：11183',
			        src: ''
			      },{
			        content: '顺丰速运：95338',
			        src: ''
			      },{
			        content: '中通快递：95311',
			        src: ''
			      },{
			        content: '圆通速递：95554',
			        src: ''
			      },{
			        content: '申通快递：95543',
			        src: ''
			      },{
			        content: '百世汇通：95320',
			        src: ''
			      },{
			        content: '韵达快递：95546',
			        src: ''
			      },{
			        content: '京东物流：950616',
			        src: ''
			      },{
			        content: '优速快递：95349',
			        src: ''
			      },{
			        content: '国通快递：95327',
			        src: ''
			      },{
			        content: '天天快递：400-188-8888',
			        src: ''
			      },{
			        content: '极兔快递：400-820-1666',
			        src: ''
			      },{
			        content: '德邦：95353',
			        src: ''
			      }]
			    },{
			      id: '18',
			      title: '下单提示“请检查云打印机状态！状态：离线”。',
			      answer: [{
			        content: '',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe18.png'
			        }],
			      },{
			        content: '云打印机离线，请重新连接云打印机网络，可参考联网教程。',
			        src: ''
			      }]
			    },{
			      id: '19',
			      title: '下单提示“打印点信息不正确或未设置云打印机”。',
			      answer: [{
			        content: '',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe19.png'
			        }],
			      },{
			        content: '①若扫码下单使用云打印机打印，请在通用版-分享寄件中选择已添加好的云打印机SN号，并将“状态检测”打开。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe19-2.png'
			        }],
			      },{
			        content: '②若扫码下单到小程序“递小宝”中打印，但用的是蓝牙打印机，请将递小宝中的“状态检测”关闭，打印设置-打印时机更改为下单不打印。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe19-3.png'
			        },{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe19-4.png'
			        }],
			      }]
			    },{
			      id: '20',
			      title: '扫码下单提示“No date or error” ',
			      answer: [{
			        content: '',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe20.png'
			        }],
			      },{
			        content: '请删除小程序“快递猫寄件助手”，重新扫描快递员或商家二维码下单。',
			        src: ''
			      }]
			    },{
			      id: '21',
			      title: '打印时提示“云服务到期，请先续费”怎么处理？',
			      answer: [{
			        content: '',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe21.png'
			        }],
			      },{
			        content: '①确认打印机云服务到期时间，若已到期可通过云打印机管理点击“续费”，支付成功后即可恢复；通用版、企业版、电商版和小程序“递小宝”中都可以操作。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe21-2.png'
			        }],
			      },{
			        content: '②检查云打印中添加的序列号字母大小写是否正确，未区分大小写无法获取到云服务套餐的时间。',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe21-3.png'
			        }],
			      }]
			    },{
			      id: '22',
			      title: '无法下单成功提示“正在打印请稍后”，如图所示： ',
			      answer: [{
			        content: '',
			        src: [{
			          url: 'https://www.kuaidimao.com/data/download/sendmina_mixed_help/qe22.png'
			        }],
			      },{
			        content: '下单信息中地址重复、包含非法字符或与地址库不匹配，请检查并重新编辑再提交。',
			        src: ''
			      }]
			    }
				
				
				],
				
				
			    showList: {},
			
			}
		},
		methods: {
			//跳转到主界面
			goExpressIndex() {
				uni.redirectTo({
					url: '../express/express'
				});
			},
			//跳转到查包裹
			goCheckExpress() {
				uni.redirectTo({
					url: '../checkExpress/checkExpress'
				});
			},
			
			
		}
	}
</script>

<style>
	/* page {
		width: 100%;
		font-family: '微软雅黑';
		background-color: #eeeeee;
		padding-bottom: 200rpx;
	} */

	page{
		width: 100%;
	  background: rgb(243, 246, 250);
	  font-size: 26rpx;
	  	padding-bottom: 200rpx;
	}
	.body_item{
	  width: 660rpx;
	  border-radius: 20rpx;
	  padding: 28rpx 20rpx;
	  border-bottom: 1px solid rgb(243, 246, 250);
	  background: #fff;
	  margin: 20rpx auto;
	}
	.title{
	  height: 80rpx;
	  font-size: 32rpx;
	  font-weight: bold;
	}
	.answer{
	  text-indent: 2em;
	  line-height: 2em;
	  color: grey;
	}
	


</style>

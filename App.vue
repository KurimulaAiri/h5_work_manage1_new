<script>
	import Http from './static/utils/http.js';
	export default {
		globalData: {
			userInfo: null,
			version: 'V.2.9.18',
			defaultsender: [], //默认寄件人 
			searchflag: false, //用来控制快递重查
			vermode: 0,//寄件模式
			id_upurl: 'https://www.kuaidimao.top/xapi/identity_img',//身份证图片上传
			parse_upurl: 'https://www.kuaidimao.top/xapi/ocr_normal',//图片识别图片上传	
		},
		onLaunch: function(options) {
			console.log('---app---onLaunch--->options', options);
			
			uni.showLoading({
				title: '加载中',
				//#ifdef H5 || MP-WEIXIN || MP-BAIDU
				mask: true, //支付宝不支持mask
				//#endif
			});
			if (process.env.NODE_ENV === 'development') {
				uni.setStorageSync('domain', 'https://www.kuaidimao.com');
				
			} else {
				uni.setStorageSync('domain', 'https://www.kuaidimao.com');
			}
			uni.hideLoading();

			
			//#ifndef H5
			// this.getDomain();
			//#endif
			
			uni.removeStorageSync('showTk');
			
			//#ifdef MP-WEIXIN
			//新的二维码识别填入
			if (options.query && options.query.q) {
				let url = decodeURIComponent(options.query.q);
				let query = url.split('?')[1];
				if (query) {
					let queryArr = query.split('&');
					let queryInfo = {};
					for (let i = 0; i < queryArr.length; i++) {
						queryInfo[queryArr[i].split('=')[0]] = queryArr[i].split('=')[1];
						if (queryArr[i].split('=')[0] != 'sign') {
							uni.setStorageSync(queryArr[i].split('=')[0], queryArr[i].split('=')[1]);
						}
					}
					if (queryInfo['sign']) {
						console.log('微信sign', queryInfo['sign']);
						uni.setStorageSync('scene', queryInfo['sign']); //扫码进来的参数
					} else {
						uni.setStorageSync('scene', '1');
					}
				}
			}
			//旧的二维码识别填入（从公众号分享的店铺点进来）
			if (options.query.scene) {
				console.log('options.query.scene', options.query.scene);
				uni.setStorageSync('scene', options.query.scene); //扫码进来的参数
			}
			//#endif
			
			//#ifdef MP-ALIPAY
			if (options.query && options.query.qrCode){
				let url = decodeURIComponent(options.query.qrCode);
				let start = url.indexOf("?") + 1;
				let str = url.substr(start);
				let arr = str.split("&");
				let obj = {};
				for (let i = 0; i < arr.length; i++) {
				  let arr2 = arr[i].split("=");
				  obj[arr2[0]] = arr2[1];
				}
				if(obj['sign']){
					console.log('支付宝sign', obj['sign']);
					uni.setStorageSync('scene', obj['sign']); //扫码进来的参数
				}else{
					uni.setStorageSync('scene', '1');
				}
			} 
			// else{
			// 	uni.removeStorageSync('scene');
			// }
			//#endif
			
			/**
			 * 开发本地运行设置店铺账号相关参数
			 */
			// uni.setStorageSync('scene', 'bec95dad813127d8030608e2b3eaadef');//测试站账号
		},
		onShow: function(options) {
			console.log('---app---onShow--->options11111', options);
			
			//#ifdef MP-WEIXIN
			const updateManager = wx.getUpdateManager();
			updateManager.onCheckForUpdate(function (res) {
			  // 请求完新版本信息的回调
			  console.log(res.hasUpdate);
			})
			updateManager.onUpdateReady(function () {
				updateManager.applyUpdate(); //强制小程序重启并使用新版本。
				// wx.showModal({
				// 	title: '更新提示',
				// 	content: '新版本已经准备好，是否重启应用？',
				// 	success: function (res) {
				// 	  if (res.confirm) {
				// 		// 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
				// 		updateManager.applyUpdate();
				// 	  }
				// 	}
				// })
			})
			updateManager.onUpdateFailed(function () {
			  // 新版本下载失败
			})
			//#endif
			
			uni.setStorageSync('firstOpen', '1'); //设置是不是重新进来的
			//存储场景值 微信 
			uni.setStorageSync('wxscene', options.scene);
			//storage中scene为1代表扫描错误二维码 若上次扫描错误的二维码讲scene置1，现在不是扫码进来则要清空
			//1001：发现栏小程序主入口，“最近使用”列表（基础库2.2.4版本起将包含“我的小程序”列表）、
			//1011：扫描二维码、
			//1047：扫描小程序码、
			//1017：前往体验版的入口页、
			//1089：微信聊天主界面下拉，“最近使用”栏（基础库2.2.4版本起将包含“我的小程序”栏）
			if (uni.getStorageSync('scene') == '1' && options.scene != 1011 && options.scene != 1047) {
				uni.removeStorageSync('scene');
			}
			
			uni.setStorageSync('showOperating_1', true); //设置提示--管理员页面
			uni.setStorageSync('showOperating_2', true); //设置提示--套餐说明
		},
		onHide: function() {
			uni.setStorageSync('firstOpen', '1');//关闭时记得重置：是不是重新进来的
			uni.removeStorageSync('showOperating_1');//关闭时记清：提示--管理员页面
			uni.removeStorageSync('showOperating_2');//关闭时记清：设置提示--套餐说明
		},
		methods: {
			//是否获取openid
			isGetOpenid() {
				let root = this;
				return new Promise(function(resolve, reject) {
					if (uni.getStorageSync('openid') == '' || uni.getStorageSync('openid') == null) {
						//根据不同平台使用login登录方法		
						uni.getProvider({
							service: 'oauth',
							success: function(res) {
								uni.login({
									provider: res.provider,
									success: function(res) {
										// root.getOpenid(res.code);
										
										//#ifdef MP-ALIPAY
										Http.get('alipay_user_id', {
											code: res.code
										}).then(
											(res) => {
												uni.setStorageSync('openid', res.data.data.user_id);
												resolve(true);
												// uni.hideLoading();
											}
										);
										//#endif
										
										//#ifdef MP-WEIXIN
										Http.get('wxa_openid', {
											js_code: res.code,
											app_type: 'X_HELP'
										}).then(
											(res) => {
												console.log('----------openid-------1---', res.data.data.openid);
												uni.setStorageSync('openid', res.data.data.openid);
												uni.setStorageSync('session_key', res.data.data.session_key);
												resolve(true);
												// uni.hideLoading();
											}
										);
										//#endif
									}
								});
							}
						});
					}else{
						resolve(true);
						// uni.hideLoading();
					}
				})
			},
			
			
			
			// //地址调度器
			// getDomain() {
			// 	uni.showLoading({
			// 		title: '加载中',
			// 		//#ifdef H5 || MP-WEIXIN || MP-BAIDU
			// 		mask: true, //支付宝不支持mask
			// 		//#endif
			// 	});
			// 	if (process.env.NODE_ENV === 'development') {
			// 		uni.setStorageSync('domain', 'https://c.kuaidimao.com');
			// 	} else {
			// 		uni.setStorageSync('domain', 'https://www.kuaidimao.com');
			// 	}
			// 	uni.hideLoading();
			// 	this.isGetOpenid();
			// },
			// //是否获取openid
			// isGetOpenid() {
			// 	let root = this;
			// 	if (uni.getStorageSync('openid') == '' || uni.getStorageSync('openid') == null) {
			// 		//根据不同平台使用login登录方法		
			// 		uni.getProvider({
			// 			service: 'oauth',
			// 			success: function(res) {
			// 				uni.login({
			// 					provider: res.provider,
			// 					success: function(res) {
			// 						root.getOpenid(res.code);
			// 					}
			// 				});
			// 			}
			// 		});
			// 	}
			// },
			// //获取并存储openid
			// getOpenid(code) {
			// 	//#ifdef MP-ALIPAY
			// 	Http.get('alipay_user_id', {
			// 		code: code
			// 	}).then(
			// 		(res) => {
			// 			uni.setStorageSync('openid', res.data.data.user_id);
			// 		}
			// 	);
			// 	//#endif
				
			// 	//#ifdef MP-WEIXIN
			// 	Http.get('wxa_openid', {
			// 		js_code: code,
			// 		app_type: 'X_HELP'
			// 	}).then(
			// 		(res) => {
			// 			console.log('----------openid-------1---', res.data.data.openid);
			// 			uni.setStorageSync('openid', res.data.data.openid);
			// 			uni.setStorageSync('session_key', res.data.data.session_key);
			// 		}
			// 	);
			// 	//#endif
			// },
		}
	}
</script>

<style>
	/*每个页面公共css */
	@font-face {
		font-family: 'iconfont';
		src: url('https://at.alicdn.com/t/font_1685210_orl1q0r850h.ttf') format('truetype');
	}
	.iconfont{
		font-family: iconfont;
		font-size: 25px;
	}
	.snow-container{
		height: 100% !important;
	}
	.Location_Msg  .pointList{
		    overflow-x: inherit;
	}
	@font-face {
	  font-family: 'iconfont';  /* Project id 2638203 */
	  src: url('//at.alicdn.com/t/font_2638203_9zvmmbot9lq.woff2?t=1624872426867') format('woff2'),
	       url('//at.alicdn.com/t/font_2638203_9zvmmbot9lq.woff?t=1624872426867') format('woff'),
	       url('//at.alicdn.com/t/font_2638203_9zvmmbot9lq.ttf?t=1624872426867') format('truetype');
	}
	@font-face {
	  font-family: 'iconfont';  /* Project id 2502392 */
	  src: url('//at.alicdn.com/t/font_2502392_m6pjhco62y.woff2?t=1624263346081') format('woff2'),
	       url('//at.alicdn.com/t/font_2502392_m6pjhco62y.woff?t=1624263346081') format('woff'),
	       url('//at.alicdn.com/t/font_2502392_m6pjhco62y.ttf?t=1624263346081') format('truetype');
	}
</style> 

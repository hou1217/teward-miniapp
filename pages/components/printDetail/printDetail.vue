<template>
	<view class="container" v-if="JSON.stringify(orderInfo) !== '{}'">
		<view class="content_box">
			<image class="img" src="/static/pages/images/ji.png"></image>
			<view class="content">
				<text class="name" v-cloak>{{ orderInfo.sendMan }}</text>
				<text class="mobile"
					v-cloak>{{ orderInfo.sendMobile ? orderInfo.sendMobile : orderInfo.sendPhone }}</text>
				<view class="area" v-if="orderInfo.sendProvince" v-cloak>
					{{ orderInfo.sendProvince }}-{{ orderInfo.sendCity }}-{{ orderInfo.sendCounty }}
				</view>
				<view class="addr" v-cloak>{{ orderInfo.sendAddress }}</view>
			</view>
		</view>
		<view class="content_box">
			<image class="img" src="/static/pages/images/shou.png"></image>
			<view class="content">
				<text class="name" v-cloak>{{ orderInfo.recMan }}</text>
				<text class="mobile" v-cloak>{{ orderInfo.recMobile ? orderInfo.recMobile : orderInfo.recPhone }}</text>
				<view v-if="['TaoBao'].includes(orderInfo.platformId)">
					<image v-if="!decrypt.rec" src="/static/images/icon_bi@2x.png" class="eyes-image"
						@tap="showInfo('rec')"></image>
					<image v-else src="/static/images/icon_kai@2x.png" class="eyes-image" @tap="hiddenInfo('rec')">
					</image>
				</view>
				<view class="area" v-if="orderInfo.recProvince" v-cloak>
					{{ orderInfo.recProvince }}-{{ orderInfo.recCity }}-{{ orderInfo.recCounty }}
				</view>
				<view class="addr" v-cloak>{{ orderInfo.recAddress }}</view>
			</view>
		</view>
		<view class="content_box1">
			<view v-for="(item, index) in goodsInfo" :key="index">
				<view class="item">
					<text class="_label">内容品名：</text>
					<text class="item_addr">{{ item.title }}</text>
				</view>

				<view class="item">
					<text class="label">SKU：</text>
					<text class="addr">{{ item.skuPropertiesName || '' }}</text>
				</view>

				<view class="item">
					<text class="_label">数量：</text>
					<text class="item_addr">{{ item.num }}</text>
				</view>

				<!-- <view class='item'>
        <text class='_label'>数量：</text><text class='item_addr'>{{item.num}}</text>
      </view> -->
			</view>

			<view>
				<text class="label">重量：</text>
				<text class="addr">{{ orderInfo.weight ? orderInfo.weight / 1000 + 'kg' : '' }}</text>
			</view>
			<!--            <view v-if="orderInfo.collectionMoney">
                <text class="label">代收金额：</text>
                <text class="addr">{{ orderInfo.collectionMoney ? orderInfo.collectionMoney + '元' : '' }}</text>
            </view> -->
			<view>
				<text class="label">卖家备注：</text>
				<text class="addr">{{ orderInfo.sellerMessage ? orderInfo.sellerMessage : '' }}</text>
			</view>
			<view>
				<text class="label">买家备注：</text>
				<text class="addr">{{ orderInfo.buyerMessage ? orderInfo.buyerMessage : '' }}</text>
			</view>
			<view>
				<text class="label">快递服务：</text>
				<text class="addr" v-if="billInfo && billInfo.billCode">
					<text style="padding-right: 20rpx;" v-for="item in billInfo.billIncrementDtoList"
						:key="item.increType">{{getIncrement2(item)}}</text>
				</text>
				<text class="addr" v-else>
					<text style="padding-right: 20rpx;" v-for="item in orderIncrementList"
						:key="item.increType">{{getIncrement(item)}}</text>
				</text>
			</view>
		</view>
		<view class="content_box1">
			<view>
				<text class="label">订单号：</text>
				<text class="addr" @tap="copyOrderId(orderInfo.tid)">{{ orderInfo.tid ? orderInfo.tid : '' }}<text
						class="copy-img"></text></text>
			</view>
			<view v-if="orderInfo.expressName">
				<text class="label">物流公司：</text>
				<text class="addr">{{ orderInfo.expressName }}</text>
			</view>
			<view v-if="orderInfo.staffName">
				<text class="label">协议快递员：</text>
				<text class="addr">{{ orderInfo.staffName }}</text>
			</view>
			<view v-if="orderInfo.agentStatus === 2 || orderInfo.agentStatus === 3">
				<text class="label">代理人：</text>
				<text class="addr">{{ orderInfo.proxyName || '-' }}</text>
			</view>
			<view v-if="orderInfo.agentStatus === 2 || orderInfo.agentStatus === 3">
				<text class="label">代理公司：</text>
				<text class="addr">{{ orderInfo.proxyCompany || '-' }}</text>
			</view>
			<view v-if="orderInfo.agentStatus === 1 || orderInfo.agentStatus === 3">
				<text class="label">供货商：</text>
				<text class="addr">{{ orderInfo.supplierName || '-' }}</text>
			</view>
			<view v-if="orderInfo.agentStatus === 1 || orderInfo.agentStatus === 3">
				<text class="label">供货公司：</text>
				<text class="addr">{{ orderInfo.supplierCompany || '-' }}</text>
			</view>
			<view>
				<text class="label">下单时间：</text>
				<text class="addr">{{ formatDateChange(orderInfo.orderdate) }}</text>
			</view>

			<!-- 已打印订单详情 -->
			<view v-if="!print">
				<text class="label">打印时间：</text>
				<text class="addr">{{ formatDateChange(orderInfo.printdate) }}</text>
				<!--                <view class="print_time">
                    <view class="addr" v-for="(item, index) in subList.printDateTime" :key="index">{{ item }}</view>
                </view> -->
			</view>

			<view>
				<text class="label">店铺名称：</text>
				<text class="addr">{{ subList.shopName }}</text>
			</view>
			<view>
				<text class="label">订单状态：</text>
				<text class="addr">
					{{
                        orderInfo.orderStatus === 1
                            ? '代付款'
                            : orderInfo.orderStatus === 2
                            ? '已付款'
                            : orderInfo.orderStatus === 3
                            ? '已发货'
                            : orderInfo.orderStatus === 4
                            ? '已收货'
                            : orderInfo.orderStatus === 5
                            ? '订单完成'
                            : orderInfo.orderStatus === 6
                            ? '订单关闭'
                            : '其他'
                    }}
				</text>
			</view>
			<view>
				<text class="label">订单来源：</text>
				<text class="addr" v-if="orderInfo.orderChannel == 3">微商订单</text>
				<text v-else class="addr">{{ orderInfo.platformId }}</text>
			</view>
		</view>
		<view v-if="buttonShow">
			<view v-if="print" :class="from !== 'myBuys' ? 'bottom' : ''">
				<view class="more" @tap.stop.prevent="onMore"
					v-if="lists[0].platStatus !== '0' && from !== 'myBuys' && orderInfo.agentStatus !== 1 && orderInfo.agentStatus !== 3">
					<image src="/static/images/more_point.png"></image>
				</view>
				<view class="bottomRight">
					<view class="white"
						v-if="orderInfo.platformId === '线下订单' && lists[0].agentStatus !== 1 && lists[0].agentStatus !== 3 && orderInfo.printStatus !== '3' && from !== 'myBuys' && orderInfo.status != '1' && orderInfo.status !== '0' && orderInfo.agentStatus !== 10"
						@tap="editOrder">
						编辑快递
					</view>
					<view v-if="
                            !(lists[0].platStatus === '0' || lists[0].platStatus === '1') &&
                            from !== 'myBuys' &&
                            lists[0].agentStatus !== 1 &&
                            lists[0].agentStatus !== 3 &&
                            orderInfo.agentStatus !== 10
                        " class="white" @tap.stop.prevent="onSubmit">
						提交给快递员
					</view>
					<!-- <view wx:if="{{lists[0].plateFormID === 'miniapp' && lists[0].platStatus === '0'}}" class='default'>打印</view> -->
					<view class="primary"
						v-if="lists[0].platStatus !== '0' && from !== 'myBuys' && orderInfo.agentStatus !== 1 && orderInfo.agentStatus !== 3 && orderInfo.agentStatus !== 10"
						@tap.stop.prevent="handlePrintOrder">
						打印
					</view>
					<view v-if="(orderInfo.agentStatus === 1 || orderInfo.agentStatus === 3) && from !== 'myBuys'"
						class="white" @tap.stop.prevent="cancelProxyOrder">
						撤回订单
					</view>
				</view>
			</view>

			<!-- 已打印订单详情 -->
			<view v-if="!print" class="bottom">
				<view class="white" @tap.stop.prevent="onResend">再寄一单</view>
				<view class="white" @tap.stop.prevent="handleReprintOrder">原单重打</view>
				<view class="primary" @tap.stop.prevent="onExpress">查看物流</view>
			</view>
		</view>
	</view>
</template>

<script>
	import regeneratorRuntime from '../../../libs/regenerator';
	import {
		selectOrderInfo,
		deleteOrder,
		taobaoSignApi,
		taoBaoToptokenApi,
		getSecTokenByBX
	} from '../../../utils/service';
	import printOrder from '../../../service/print';
	import {
		formatTime
	} from '../../../utils/util';
	const utils = require('../../../utils/util');
	const app = getApp();
	export default {
		data() {
			return {
				decrypt: {
					rec: false,
					recAddress: false,
					send: false,
					sendAddress: false
				},
				decryptList: {},
				noDecryptList: {},
				lists: [],
				repeat: false,
				printAll: 1,
				checked: [true],
				orderList: false,
				options: {
					number: true,
					prefix: true,
					color: 'black',
					debug: false,

					onValid() {},

					onInvalid() {},

					onSuccess() {},

					onError() {}
				},
				incrementList: {
					1: '代收',
					3: '到付',
					6: '保价'
				},
				incrementList2: {
					0: '尊享',
					1: '优鲜送',
					2: '星联',
					3: '当日达',
					4: '星联同城',
					5: '星联文件',
					7: '冷链尊享',
					8: '冷链优鲜送',
					9: 'VIP尊享',
					10: '标快',
					11: '特快',
					12: '代收',
					13: '到付',
					14: '保价',
					15: '签单返还'
				},
				efaceList: [],
				selectEface: '',
				privateList: [],
				daishouMoney: '',
				baojiaMoney: '',
				daofuMoney: '',
				localIp: ''
			};
		},
		mixins: [printOrder],
		props: {
			orderIncrementList: {
				type: Array,
				default: () => []
			},
			print: {
				type: Boolean,
				default: true
			},
			list: {
				type: Array,
				default: () => []
			},
			billInfo: {
				type: Object,
				default: () => ({})
			},
			orderInfo: {
				type: Object,
				default: () => ({})
			},
			goodsInfo: {
				type: Array,
				default: () => []
			},
			subList: {
				type: Object,
				default: () => []
			},
			from: {
				type: String,
				default: ''
			},
			buttonShow: {
				type: Boolean,
				default: true
			}
		},
		mounted: () => {
			wx.getLocalIPAddress({
				success(res) {
					this.localIp = res.localip
				}
			})
		},
		methods: {
			hiddenInfo(type) {
				if (type === 'rec') {
					this.orderInfo.recMan = this.decryptList.recMan;
					this.orderInfo.recMobile = this.decryptList.recMobile;
					this.orderInfo.recPhone = this.decryptList.recPhone;
				} else {
					this.orderInfo[type] = this.decryptList[type];
				}
				this.decrypt[type] = false;
			},
			showInfo(type) {
				if (this.orderInfo.platformId === 'TaoBao') {
					this.showTaoBao(type);
				}
			},
			// 生成sec-token入参
			getSecTokenParams(sign, taobaoUserId) {
				const user = JSON.parse(uni.getStorage('user'))
				return {
					appKey: TB_DECODE_CONFIG.appKey, // 后端提供
					time: moment().format('YYYY-MM-DD HH:mm:ss'), // 2021-05-27 15:03:40
					userId: String(user.id),
					taobaoUserId: String(taobaoUserId),
					topAppKey: TB_DECODE_CONFIG.topAppKey,
					appName: TB_DECODE_CONFIG.appName,
					userIp: getMapIp(user.id), // 获取映射固定ip
					ati: String(user.ati),
					sessionId: String(user.sid),
					sign
				}
			},
			// 获取sec-token
			getSecToken(sign, taobaoUserId) {
				// eslint-disable-next-line no-async-promise-executor
				return new Promise(async (resolve, reject) => {
					const params = this.getSecTokenParams(sign, taobaoUserId)
					const res = await getSecTokenApi(params)

					if (res.success === 'false') {
						this.$message.error(res.sub_msg || '解密失败！')
						reject()
					} else {
						// 本地存储
						localStorage.setItem('secToken', res.model)
						resolve(res.model)
					}
				})
			},
			async showTaoBao(type) {
				const localSecToken = uni.getStorage('secToken')
				const currentTime = this.formatDateChange(new Date())
				// 初试化secToken为null
				let secToken = null
				// 判断本地是否有sec-token缓存（直至解析提示过期，会触发重新获取）
				if (!localSecToken) {

					// 1、生成御城河sign
					const signObj = taobaoSignApi({
						shopId: this.orderInfo.shopId,
						userIp: this.localIp,
						time: currentTime
					})
					if (signObj.success === 'false') {
						const taoBaoToptoken = await getSecTokenByBX({
							appKey: '68756878', // 后端提供
							time: currentTime, // 2021-05-27 15:03:40
							userId: JSON.stringify(app.globalData.store.getters.userId),
							taobaoUserId: String(signObj.result.taobaoUserId),
							topAppKey: '21600411',
							appName: '快递管家',
							userIp: localip, // 获取映射固定ip
							ati: JSON.stringify(app.globalData.store.getters.ati),
							sessionId: JSON.stringify(app.globalData.store.getters.sid),
							sign: signObj.result.sign
						})
						if (taoBaoToptoken.success === 'false') {
							uni.showToast({
								title: taoBaoToptoken.sub_msg || '解密失败！',
								icon: 'none',
								mask: true,
								duration: 1000
							});
							return;
							
						} else {
							secToken = taoBaoToptoken.model
							uni.setStorage('secToken', taoBaoToptoken.model)
						}
					} else {
						uni.showToast({
							title: signObj.message,
							icon: 'none',
							mask: true,
							duration: 1000
						});
						return;
					}

				} else {
					secToken = localSecToken
				}

				if (type === 'rec') {
					if (this.noDecryptList.recMan) {
						this.orderInfo.recMan = this.noDecryptList.recMan;
						this.orderInfo.recMobile = this.noDecryptList.recMobile;
						this.orderInfo.recPhone = this.noDecryptList.recPhone;
						this.decrypt[type] = true;
					} else {
						const pddSign = await signPddMethodMini({
							zBody: this.list.shopId.slice(4) + tid
						});
						let request_id = ''
						if (pddSign.status) {
							request_id = pddSign.result;
						}
						const res = await pddReceiverName({
							order_sn: tid,
							request_id,
							page_table_id: this.list.shopId.slice(4)
						});
						if (res.error_msg) {
							uni.showToast({
								title: res.error_msg,
								icon: 'none',
								mask: true,
								duration: 1000
							});
							return;
						}
						this.noDecryptList.recMan = res.order_info.receiver_name;
						// const phoneRes = await pddReceiverPhone({
						// 	order_sn: tid,
						// 	request_id,
						// 	page_table_id: this.list.shopId.slice(4)
						// });
						this.noDecryptList.recMobile = res.order_info.receiver_phone;
						this.noDecryptList.recAddress = res.order_info.address;
						this.list.recMan = this.noDecryptList.recMan;
						this.list.recMobile = this.noDecryptList.recMobile;
						this.decrypt[type] = true;
					}
				} else {
					if (this.noDecryptList.recAddress) {
						this.list.recAddress = this.noDecryptList.recAddress;
						this.decrypt[type] = true;
					} else {
						let tid = this.list.tid;
						let request_id = ''
						if (this.list.enabled === 3 && (this.list.orderStatus !== 7 || this.list.orderStatus !== 6 ||
								this.list.orderStatus !== 1)) {
							tid = this.list.childTid;
						}
						const pddSign = await signPddMethodMini({
							zBody: this.list.shopId.slice(4) + tid
						});
						if (pddSign.status) {
							request_id = pddSign.result;
						}
						const res = await pddReceiverAddress({
							order_sn: tid,
							request_id,
							page_table_id: this.list.shopId.slice(4)
						});
						if (res.error_msg) {
							uni.showToast({
								title: res.error_msg,
								icon: 'none',
								mask: true,
								duration: 1000
							});
							return;
						}
						this.noDecryptList.recMan = res.order_info.receiver_name;
						this.noDecryptList.recMobile = res.order_info.receiver_phone;
						this.noDecryptList.recAddress = res.order_info.address;
						this.list.recAddress = this.noDecryptList.recAddress;
						this.decrypt[type] = true;
					}
				}
			},
			copyOrderId(value) {
				utils.copyValue(value)
			},
			formatDateChange(date) {
				return formatTime(new Date(date))
			},
			handleSureReprint(e) {
				console.log(e)
				this.efaceList = e.detail.efaceList
				this.selectEface = e.detail.selectEface
				this.privateList = e.detail.privateList
				this.executePrint(false);
			},
			handleSurePrint(e) {
				console.log(e)
				this.efaceList = e.detail.efaceList
				this.selectEface = e.detail.selectEface
				this.privateList = e.detail.privateList
				this.daishouMoney = e.detail.daishouMoney
				this.baojiaMoney = e.detail.baojiaMoney
				this.daofuMoney = e.detail.daofuMoney
				this.executePrint(false);
			},
			getIncrement(item) {
				if (item.increType === 1 || item.increType === 3 || item.increType === 6) {
					return this.incrementList[item.increType] + '(金额：' + item.money + '）';
				} else {
					return this.incrementList[item.increType];
				}
			},
			getIncrement2(item) {
				if (item.increType === 12 || item.increType === 13 || item.increType === 14) {
					return this.incrementList2[item.increType] + '(金额：' + item.increValue + '）';
				} else {
					return this.incrementList2[item.increType];
				}
			},
			// 更多操作
			onMore: function(e) {
				console.log(this.from);
				this.$emit('more', {
					detail: {
						canShowFaceBtn: false
					}
				});
			},
			editOrder: function() {
				this.$emit('edit');
			},
			handlePrintOrder: function() {
				if (this.billInfo.billCode) {
					this.$emit('hasBillPrint')
				} else {
					this.printOrder(false);
				}
			},
			handleReprintOrder: function() {
				this.$emit('rePrinter', {
					detail: ''
				});
			},
			// 查看物流
			onExpress: function() {
				this.$emit('express');
			},
			// 提交给快递员
			onSubmit: function() {
				this.$emit('submit', {
					detail: ''
				});
			},
			// 再寄一单
			onResend: function() {
				this.$emit('resend');
			},
			// 撤回订单
			cancelProxyOrder: function() {
				this.$emit('cancelProxyOrder');
			}
		},
		watch: {
			print: {
				handler: function(newValue, oldValue) {
					this.setData({
						repeat: !newValue
					});
				},

				immediate: true
			},

			list: {
				handler: function(newValue, oldValue) {
					this.setData({
						lists: newValue || [{}]
					});
				},

				immediate: true,
				deep: true
			}
		}
	};
</script>
<style>
	.container {
		width: 100%;
		background-color: #fff;
		padding-bottom: 110rpx;
	}

	.top {
		text-align: center;
		padding-top: 30rpx;
	}

	.code {
		width: 424rpx;
		height: 70rpx;
		margin: 0 auto;
	}

	.num,
	.num1 {
		color: #333;
		font-weight: bold;
		line-height: 70rpx;
		border-bottom: 1px solid #e6e6e6;
	}

	.num {
		font-size: 32rpx;
	}

	.top_item1,
	.top_item,
	.num1 {
		font-size: 28rpx;
	}

	.top_item1,
	.top_item {
		display: inline-block;
		width: 50%;
		line-height: 70rpx;
		vertical-align: top;
		box-sizing: border-box;
	}

	.top_item {
		border-right: 1px solid #e6e6e6;
	}

	.content_box1,
	.content_box {
		width: 100%;
		padding: 10rpx 30rpx 20rpx 30rpx;
		border-top: 1px solid #e6e6e6;
		box-sizing: border-box;
	}

	.content_box1 {
		padding-left: 100rpx;
	}

	.img,
	.content {
		display: inline-block;
		vertical-align: middle;
	}

	.content {
		width: calc(100% - 66rpx);
	}

	.img {
		width: 36rpx;
		height: 36rpx;
		border-radius: 50%;
		margin-right: 30rpx;
	}

	.name,
	.mobile {
		font-size: 28rpx;
		color: #333;
	}

	.name {
		display: inline-block;
		font-weight: bold;
		margin-right: 10rpx;
	}

	.print_time {
		display: inline-block;
		vertical-align: top;
		padding-top: 12rpx;
	}

	._label,
	.label,
	.area,
	.addr,
	.item_addr {
		font-size: 26rpx;
	}

	._label,
	.item_addr {
		display: inline-block;
		vertical-align: top;
	}

	.addr {
		width: 100%;
		word-break: break-all;
	}

	.item_addr {
		width: 50%;
		word-break: break-all;
	}

	._label,
	.label {
		color: #666;
	}

	.area {
		margin: 6rpx 0;
	}

	.item {
		display: inline-block;
		width: 48%;
		vertical-align: top;
	}

	.bottom {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		line-height: 90rpx;
		background-color: #fff;
		padding-right: 30rpx;
		box-sizing: border-box;
		border-top: 1px solid #e6e6e6;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 10rpx 30rpx;
		font-size: 28rpx;
	}

	.bottomRight {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.white {
		color: #0f92f4;
		background-color: #fff;
		margin-right: 20rpx;
	}

	.primary {
		color: #fff;
		background-color: #0f92f4;
	}

	.white,
	.primary {
		display: inline-block;
		vertical-align: middle;
		font-size: 26rpx;
		line-height: 60rpx;
		height: 60rpx;
		min-width: 200rpx;
		text-align: center;
		padding: 0 20rpx;
		border-radius: 8rpx;
		border: 1px solid #0f92f4;
		box-sizing: border-box;
	}

	.more {
		margin-right: 20rpx;
		display: inline-block;
	}

	.more image {
		width: 44rpx;
		height: 44rpx;
	}

	.cancel_box {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		top: 0;
		z-index: 30;
	}

	.cancel_content {
		position: fixed;
		bottom: 0;
		left: 0;
		right: 0;
		top: 100%;
		-webkit-transition: all 0.4s;
		transition: all 0.4s;
		z-index: 35;
	}

	.cancel_content_active {
		top: calc(100% - 380rpx);
	}

	.cancel_cont {
		width: calc(100% - 60rpx);
		margin: 0 30rpx 20rpx 30rpx;
		border-radius: 8rpx;
		background-color: #fff;
		overflow: hidden;
	}

	.cont_box {
		height: 168rpx;
	}

	.cont {
		width: 100%;
		height: 80rpx;
		line-height: 78rpx;
		color: #000;
		font-size: 32rpx;
		text-align: center;
		border-bottom: 1px solid #e6e6e6;
	}

	.cont_title {
		color: #999;
	}

	.copy-img {
		display: inline-block;
		position: relative;
		box-sizing: border-box;
		width: 22rpx;
		height: 22rpx;
		margin-left: 20rpx;
		margin-right: 10rpx;
	}

	.copy-img::before {
		position: absolute;
		content: '';
		top: 0;
		left: 0;
		width: 17rpx;
		height: 17rpx;
		border-top: 2rpx solid #ccc;
		border-left: 2rpx solid #ccc;
	}

	.copy-img::after {
		position: absolute;
		content: '';
		top: 6rpx;
		left: 6rpx;
		width: 16rpx;
		height: 16rpx;
		border: 2rpx solid #ccc;
	}
</style>

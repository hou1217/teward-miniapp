const utils = require('../utils/util');

import { queryDeviceDeploy, getStaffInfoByCode, printOrders, doPrint, reprintOrder, getCustomerUserInfo, rePrintMiniAppOrder } from '../utils/service';
import regeneratorRuntime from '../libs/regenerator';
import { BleUtil } from '@/service/blePrinter.js';
import { userSettingTemplage } from '../utils/data_manager';
const app = getApp();
export default {
    data() {
        return {
            express: {
                expressNo: '',
                expressName: ''
            },

            isPrint: false
        };
    },
    props: {},
    methods: {
        // 打印方法
        // isDirectPrint： 是否单个直接打印
        // directIndex：打印的订单在数组中的索引
        // 注：Beahvior被引入后可以使用引入者的公共属性、方法
        printOrder: async function (isDirectPrint, directIndex) {
            // 判断待打印订单总数
            if (this.printAll > 10) {
                uni.showModal({
                    title: '提示',
                    content: '一次最多可批量打印10单',
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            } // 到付订单数组

            let toPayOrder = [];
            let checkedOrder = [];
            let agentOrder = []; // 直接打印

            if (isDirectPrint) {
                console.log(isDirectPrint); // 到付订单的订单类型为3

                let item = this.lists[directIndex];

                if (item === undefined) {
                    return;
                }

                if (item.ordertype === 3) {
                    toPayOrder.push(item);
                } else if (item.agentStatus === 1 || item.agentStatus === 3) {
                    agentOrder.push(item);
                }

                checkedOrder.push(item);
            } else {
                // 非批量直接打印
                this.checked.map((item, index) => {
                    if (item) {
                        let orderItem = this.lists[index];

                        if (orderItem != undefined) {
                            if (orderItem.ordertype === 3) {
                                toPayOrder.push(orderItem);
                            }

                            if (orderItem.agentStatus === 1 || orderItem.agentStatus === 3) {
                                agentOrder.push(orderItem);
                            }

                            checkedOrder.push(orderItem);
                        }
                    }
                });
            }

            if (agentOrder.length > 0) {
                uni.showModal({
                    title: '提示',
                    content: '您的订单已提交给供货商，请联系供货商打印',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            } // 存在到付订单，不允许打印
			this.judgeInstallation(isDirectPrint, directIndex);
            // if (toPayOrder.length > 0) {
            //     let that = this;
            //     uni.showModal({
            //         title: '提示',
            //         content: '小程序不支持打印到付订单',
            //         showCancel: false,
            //         cancelColor: '#333333',
            //         confirmColor: '#3B95FA',
            //         success: function (res) {
            //             if (res.confirm) {
            //                 if (toPayOrder.length !== checkedOrder.length) {
            //                     that.judgeInstallation(isDirectPrint, directIndex);
            //                 }
            //             }
            //         }
            //     });
            // } else {
            //     this.judgeInstallation(isDirectPrint, directIndex);
            // }
        },
        // 打印机判断逻辑
        judgeInstallation: function (isDirectPrint, directIndex) {
			if (!this.repeat) {
                // 如果非原单重打
                if (this.canShow(isDirectPrint, directIndex)) {
                    this.showEfaceList(isDirectPrint, directIndex);
                    console.log('弹出面单列表');
                } else {
                    app.globalData.startPrinting = true;
                }
            } else if (this.repeat) {
                // 原单重打
                console.log('执行原单重打逻辑');
                app.globalData.startPrinting = true;
            }

            if (app.globalData.lastInterval != 0) {
                clearInterval(app.globalData.lastInterval);
                console.log('清除上一次的计时器');
            } // 起定时器，周期检查是否有需要打印的单

            app.globalData.lastInterval = setInterval(() => {
                console.log('打印等待中...', app.globalData.startPrinting);

                if (app.globalData.startPrinting) {
                    console.log('当前连接的设备',app.globalData.store.getters.connectedPrinter);
                    app.globalData.startPrinting = false;
                    clearInterval(app.globalData.lastInterval);
                    console.log('清空计时器', app.globalData.lastInterval);
                    console.log('执行打印逻辑');
                    this.executePrint(isDirectPrint, directIndex); // 如果有打印, 不管何处触发, 均发送事件触发刷新待打印列表
                    // 调用打印场景如下：
                    // 1. 待打印页列表, 打印后发送本事件, 不影响后续流程
                    // 2. 待打印详情页, 打印后发送本事件, 返回待打印列表页会触发刷新逻辑
                    // 3. 其他情况页面, 在切换到待打印列表页时本就会触发刷新操作, 也不影响原有逻辑

                    utils.event.trigger('REFRESH-PRINTING');
                }
            }, 500);
        },
        canShow: function (isDirectPrint, directIndex) {
            let orders = [];
            console.log(this.lists);

            if (isDirectPrint) {
                if (this.lists[directIndex].billCode == null) {
                    orders.push(this.lists[directIndex]);
                }
            } else {
                this.checked.map((item, i) => {
                    if (item && this.lists[i].billCode == null) {
                        orders.push(this.lists[i]);
                    }
                });
            }

            return orders.length > 0;
        },
        showEfaceList: async function (isDirectPrint, directIndex) {
			console.log('this.list:', this.list)
			if (isDirectPrint) {
				this.$emit('openEface', [this.lists[directIndex]]);
			} else {
				this.$emit('openEface', this.list);
			}

        },
        // 打印机连接记录
        showDeviceList: async function (canShow) {
            try {
                const res = await queryDeviceDeploy({});

                if (res.status) {
                    if (!res.result || res.result.length == 0) {
                        uni.navigateTo({
                            url: '/pagesPackage/center/page/printerManagement/printerManagement'
                        });
                        return;
                    }

                    this.$emit('printer', {
                        detail: {
                            devices: res.result,
                            canShow: canShow
                        }
                    });
                }
            } catch (e) {
                console.warn('获取打印机连接记录', e);
            }
        },
        executePrint: function (isDirectPrint, directIndex) {
            this.printCheckOrders(isDirectPrint, directIndex);
        },
        // 获取面单
        getSelectedAccount: function () {
            const express = uni.getStorageSync('express');

            if (express) {
                this.setData({
                    express: {
                        expressNo: express.expressNo,
                        expressName: express.expressName,
                        shareId: express.shareId || null,
                        offLineSheetId: express.offLineSheetId,
                        channel: express.channel
                    }
                });
                uni.removeStorageSync('express');
            } else {
                this.setData({
                    express: {
                        expressNo: '',
                        expressName: '',
                        shareId: null,
                        accountId: '',
                        channel: ''
                    }
                });
            }

            console.log('获取到的面单信息', this.express.expressNo, this.express.expressName);
        },
        printCheckOrders: async function (isDirectPrint, directIndex) {
            // 打印条件满足，锁定按钮
            app.globalData.isPrintOk = true;
            const that = this;
            const _checked = this.checked;
            this.getSelectedAccount();
            console.log('选中下标数组', _checked);
            console.log('原单重打列表', this.list);
            console.log('选中打印列表', this.lists);
            let orderIds = [];
			let platformId = ''
            if (this.repeat) {
				orderIds.push(this.list[0].id);
				if (this.list[0].plateFormId === 'TaoBao') {
					platformId = this.list[0].plateFormId
				}
                // if (this.lists[0].ordertype !== 3) {
                //     orderIds.push(this.list[0].id);
                // }
            } else {
                if (this.lists === undefined || !(this.lists && this.lists.length > 0)) {
                    return;
                }

                if (isDirectPrint) {
                    orderIds.push(this.lists[directIndex].id);
					if (this.lists[directIndex].plateFormId === 'TaoBao') {
						platformId = this.lists[directIndex].plateFormId
					}
					// platformId = this.lists[directIndex].plateFormId
                } else {
					if (this.lists[0].plateFormId === 'TaoBao') {
						platformId = this.lists[0].plateFormId
					}
                    _checked.map((item, i) => {
                        if (item) {
                            orderIds.push(this.lists[i].id);
                        }
                    });
                }
            }

            if (orderIds.length == 0) {
                console.log('没有选中任何订单');
                uni.showModal({
                    title: '打印失败',
                    content: '没有选中任何订单',
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA'
                });
                return;
            } // 获取用户设置的面单模版
			console.log('privateList:', this.privateList)
           const privacyList = this.privateList.filter(item => { return item.checked }).map(item => item.value)
		   console.log('privacyList:', privacyList)
            if (app.globalData.store.getters.userLastPrinter.flag == 0) {
				let supportFlag = false
				let name = app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel
				app.globalData.supportPrinters.forEach(function (e) {
				    if (name.indexOf(e) >= 0) {
				        supportFlag = true;
				    }
				});
				if (!supportFlag) {
					uni.showModal({
					    title: '温馨提示',
					    content: '该打印机不兼容，请连接适配打印机进行打印',
					    cancelText: '我知道了',
					    confirmText: '链接帮助',
					    cancelColor: '#666666',
					    confirmColor: '#3B95FA',
					    success: function (res) {
					        if (res.confirm) {
					            uni.navigateTo({
					                url: '/pagesPackage/center/page/connectedHelp/connectedHelp'
					            });
					        } else if (res.cancel) {
					        }
					    }
					});
					return false
				}
                const connectedDevices = await new BleUtil().getConnectedBluetoothDevices({
                    services: [app.globalData.store.getters.userLastPrinter.serviceId]
                });
                let printer = connectedDevices.devices[0];
                let userLastPrinter =app.globalData.store.getters.userLastPrinter;
                userLastPrinter['name'] = printer && printer.name;
                 app.globalData.store.dispatch('setState', {
                    userLastPrinter: userLastPrinter
                });
                uni.setStorageSync('userLastPrinter', userLastPrinter);
            } //调用打印接口
			 let param = {}
			 console.log(this.repeat || (isDirectPrint && this.lists[directIndex].billInfo))
			if (this.repeat) {
				param = {
					orderIds: JSON.stringify(orderIds),
					platformId: platformId,
					sheetMode: app.globalData.store.getters.printTemplate ? app.globalData.store.getters.printTemplate.sheetMode : 'PRINT_SHEET',
					privacyList: JSON.stringify(privacyList),
					deviceId: app.globalData.store.getters.userLastPrinter.flag == 0 ? null : app.globalData.store.getters.userLastPrinter.deviceId,
					pFlag: app.globalData.store.getters.userLastPrinter.flag,
					qrcodeId: app.globalData.store.getters.userLastPrinter.flag == 2 ? app.globalData.store.getters.userLastPrinter.qrcodeId : '',
					userNickName: app.globalData.store.getters.userName,
					printerName: app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel || null
				}
			} else {
				if (isDirectPrint && this.lists[directIndex].billInfo) {
					param = {
						orderIds: JSON.stringify(orderIds),
						platformId: platformId,
						expressNo: this.lists[directIndex].billInfo.expressNo || 'ZTO',
						offLineSheetId: this.lists[directIndex].billInfo.companyId,
						eOrderType: this.lists[directIndex].billInfo.eorderType,
						sheetMode: app.globalData.store.getters.printTemplate ? app.globalData.store.getters.printTemplate.sheetMode : 'PRINT_SHEET',
						privacyList: JSON.stringify(privacyList),
						deviceId: app.globalData.store.getters.userLastPrinter.flag == 0 ? null : app.globalData.store.getters.userLastPrinter.deviceId,
						pFlag: app.globalData.store.getters.userLastPrinter.flag,
						qrcodeId: app.globalData.store.getters.userLastPrinter.flag == 2 ? app.globalData.store.getters.userLastPrinter.qrcodeId : '',
						userNickName: app.globalData.store.getters.userName,
						printerName: app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel || null,
						version: '4'
					}
				} else {
					if (this.list.length === 1 && this.list[0].billInfo) {
						param = {
							orderIds: JSON.stringify(orderIds),
							expressNo: this.list[0].billInfo.expressNo || 'ZTO',
							offLineSheetId: this.list[0].billInfo.companyId,
							eOrderType: this.list[0].billInfo.eorderType,
							platformId: platformId,
							sheetMode: app.globalData.store.getters.printTemplate ? app.globalData.store.getters.printTemplate.sheetMode : 'PRINT_SHEET',
							privacyList: JSON.stringify(privacyList),
							deviceId: app.globalData.store.getters.userLastPrinter.flag == 0 ? null : app.globalData.store.getters.userLastPrinter.deviceId,
							pFlag: app.globalData.store.getters.userLastPrinter.flag,
							qrcodeId: app.globalData.store.getters.userLastPrinter.flag == 2 ? app.globalData.store.getters.userLastPrinter.qrcodeId : '',
							userNickName: app.globalData.store.getters.userName,
							printerName: app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel || null,
							version: '4'
						}
					} else {
						const eface = this.efaceList[this.selectEface]
						// const appreciationList = this.efaceList[this.selectEface].segmentInfo.serviceInfos.filter(item => { return item.isSelected })
						let appreciationList = []
						let tbSheetInfo = {
							expressCode: '',
							sendProv: '',
							sendCity: '',
							sendCountry: '',
							sendAddress: '',
							siteCode: '',
							shopId: '',
							sheetType: '',
							taobaoAppreciationCode: '',
							taobaoAppreciationName: '',
							taoBaoAppreciationParmInfos: []
						}
						if (eface.type === 'cainiao') {
							// const increment = this.efaceList[this.selectEface].segmentInfo.serviceInfos.filter(item => {
							// 	return item.isSelected;
							// });
							// const incrementList = increment.map(item => {
							// 	return {

							// 	}
							// })
							tbSheetInfo = {
								expressCode: eface.expressCode,
								sendProv: eface.shipInfos[0].sendProv,
								sendCity: eface.shipInfos[0].sendCity,
								sendCountry: eface.shipInfos[0].sendCountry,
								sendAddress: eface.shipInfos[0].sendAddress,
								siteCode: eface.siteCode,
								shopId: eface.shopId,
								sheetType: eface.segmentInfo.sheetType,
								taobaoAppreciationCode: '',
								taobaoAppreciationName: '',
								taoBaoAppreciationParmInfos: []
							}
						}
						console.log(this.efaceList)
						console.log(this.selectEface)
						const serviceInfos = this.efaceList[this.selectEface] && this.efaceList[this.selectEface].segmentInfo ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || [] : []
						console.log('serviceInfos:', serviceInfos)
						serviceInfos.forEach(item => {
							if (item.serviceType === 12 && this.daishouMoney) {
								console.log('serviceType: 12', item)
								appreciationList.push({
									serviceCode: item.serviceCode,
									serviceName: item.serviceName,
									serviceType: item.serviceType,
									apperciationParmValue: this.daishouMoney,
									apperciationParmType: null,
								})
							} else if (item.serviceType === 13 && this.daofuMoney) {
								console.log('serviceType: 13', item)
								appreciationList.push({
									serviceCode: item.serviceCode,
									serviceName: item.serviceName,
									serviceType: item.serviceType,
									apperciationParmValue: this.daofuMoney,
									apperciationParmType: null,
								})
							} else if (item.serviceType === 14 && this.baojiaMoney) {
								console.log('serviceType: 14', item)
								appreciationList.push({
									serviceCode: item.serviceCode,
									serviceName: item.serviceName,
									serviceType: item.serviceType,
									apperciationParmValue: this.baojiaMoney,
									apperciationParmType: null,
								})
							} else if(item.isSelected) {
								console.log('serviceType: else', item)
								appreciationList.push({
									serviceCode: item.serviceCode,
									serviceName: item.serviceName,
									serviceType: item.serviceType,
									apperciationParmValue: null,
									apperciationParmType: null,
								})
								console.log('serviceType: else', appreciationList)
							}
						})
						console.log('appreciationList:', appreciationList)
						param = {
							orderIds: JSON.stringify(orderIds),
							platformId: platformId,
							expressNo: eface.expressCode || eface.expressNo || 'ZTO',
							sheetMode: app.globalData.store.getters.printTemplate ? app.globalData.store.getters.printTemplate.sheetMode : 'PRINT_SHEET',
							privacyList: JSON.stringify(privacyList),
							appreciationParmInfos: JSON.stringify(appreciationList),
							tbSheetInfo: JSON.stringify(tbSheetInfo),
							staffCode: eface.type === "xie" ? eface.staffCode : '',
							offLineSheetId: eface.type === "pu" ? eface.companyId : eface.type === "cainiao" ? eface.id : '',
							eOrderType: (eface.type === "pu") ? 1 : eface.type === "cainiao" ? 2 : (eface.type === "xie") ? 4 : '',
							deviceId: app.globalData.store.getters.userLastPrinter.flag == 0 ? null : app.globalData.store.getters.userLastPrinter.deviceId,
							pFlag: app.globalData.store.getters.userLastPrinter.flag,
							qrcodeId: app.globalData.store.getters.userLastPrinter.flag == 2 ? app.globalData.store.getters.userLastPrinter.qrcodeId : '',
							userNickName: app.globalData.store.getters.userName,
							printerName: app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel || null,
							shareId: (eface.shareFlag) ? eface.type === "pu" ? eface.electronicId : eface.id : null,
							version: '4',
							shareSheetType: eface.shareFrom || '',
							takeSiteName: eface.siteName || '',
							takeSiteCode: eface.siteCode || '',
							payType: (eface.expressNo === 'SF' || eface.expressNo === 'EMS' || eface.expressNo === 'ZJS') ? eface.selectType ? 3 : 1 : 3
						}
					}
				}

			}
            // let param = {
            //     orderIds: JSON.stringify(orderIds),
            //     expressNo: that.express.expressNo,
            //     expressName: that.express.expressName,
            //     deviceId:app.globalData.store.getters.userLastPrinter.flag == 0 ? null :app.globalData.store.getters.userLastPrinter.deviceId,
            //     pFlag:app.globalData.store.getters.userLastPrinter.flag,
            //     qrcodeId:app.globalData.store.getters.userLastPrinter.flag == 2 ?app.globalData.store.getters.userLastPrinter.qrcodeId : '',
            //     repeat: this.repeat,
            //     userNickName:app.globalData.store.getters.userName,
            //     templateId: printTemplate.templateId || null,
            //     printerName:app.globalData.store.getters.userLastPrinter.name ||app.globalData.store.getters.userLastPrinter.deviceLabel || null,
            //     shareId: that.express.shareId,
            //     offLineSheetId: that.express.offLineSheetId,
            //     channel: that.express.channel,
            //     version:app.globalData.store.getters.grayMap &&app.globalData.store.getters.grayMap.miniElectronic ? '3' : '2'
            // };
            console.log('param', param);
			uni.showLoading()
            const res =
               app.globalData.store.getters.userLastPrinter.flag == 0
                    ? this.repeat
                        ? await rePrintMiniAppOrder(param)
                        : await printOrders(param)
                    : !this.repeat
                    ? await doPrint(param)
                    : await rePrintMiniAppOrder(param);
			uni.hideLoading()
            if (this.repeat) {
                // 原单重打
                console.log(res);
				if (!res.status) {
					uni.showModal({
						title: '提示',
						content: res.message,
						showCancel: false,
						cancelColor: '#333333',
						confirmColor: '#3B95FA'
					});
					return;
				}
            }
			console.log('打印返回:', res)
            try {
                if (res.status) {
                    const printResult = res.result;
                    that.setData({
                        // repeat: false,
                        isPrint: false //  关闭物流公司选择
                    });

                    if (app.globalData.store.getters.userLastPrinter.flag != 0 && res.result.realNameList && res.result.realNameList.length > 0) {
                        console.log('进入realNameList')
						let realName = [];
                        const list = res.result.realNameList;
                        list.forEach((item, index) => {
                            realName.push(item);
                        });
                        uni.showModal({
                            title: '打印异常提示',
                            content:
                                realName.length === 1
                                    ? '您提交的订单中寄件人手机号未实名,无法使用云打印打单。'
                                    : '您提交的订单中有' + list.length + '个寄件人手机号未实名,无法使用云打印打单。',
                            cancelText: '暂不打印',
                            confirmText: '立即实名',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA',
                            success: function (res) {
                                uni.hideLoading();

                                if (res.confirm) {
                                    uni.navigateTo({
                                        url: '/pages/realName/realName?from=newOrder&realList=' + JSON.stringify(realName)
                                    });
                                } else if (res.cancel) {
                                    uni.switchTab({
                                        url: '/pages/printing/printing'
                                    });
                                }
                            }
                        });
                        uni.hideLoading();
                        return;
                    }

                    let printSuccess = 0; //获取用户当前操作系统

                    const userSystem = app.globalData.userSystem;
                    let isIOS = false;

                    if (userSystem.indexOf('IOS') >= 0) {
                        isIOS = true;
                    } //安卓打印列表数据

                    var andriodList = [];

                    if (printResult != undefined) {
                        const printList = printResult.printEntityList;

                        if (printList != undefined && printList.length > 0) {
                            for (var i = 0; i < printList.length; i++) {
                                const thisPrintParam = printList[i]; //打印区域内容

                                const contents = thisPrintParam.contents;
                                let current = new Date();
								const titleArr = []
								var titles = contents[0].data.shippingOptions || [];
								titles.forEach(item => {
									let title = ''
									if (item.title === '到付') {
										title = item.title + '：' + item.toPayMoney
										titleArr.push(title)
									}
									if (item.title === '代收') {
										title = item.title + '：' + item.collectionMoney
										titleArr.push(title)
									}
									if (item.title === '保价') {
										title = item.title + '：' + item.freightMoney
										titleArr.push(title)
									}
								})
                                // var title = contents[0].data.shippingOption.title;

                                // if (title != '普通订单' && title != '优鲜送') {
                                //     title = title + '：' + contents[0].data.shippingOption.services.codAmount;
                                // }

                                const sender = contents[0].data.sender || {
									address: {
										city: null,
										detail: null,
										district: null,
										province: null,
										town: null
									},
									company: null,
									mobile: null,
									name: null,
									phone: null
								};
                                const rec = contents[0].data.recipient || {
									address: {
										city: null,
										detail: null,
										district: null,
										province: null,
										town: null
									},
									company: null,
									mobile: null,
									name: null,
									phone: null
								};
                                const order = {
									cpcl: thisPrintParam.printCPCL || null,
									billCode: contents[0].data.waybillCode,
									orderType: JSON.stringify(titleArr),
									showBillCode: contents[0].data.showBillCode,
									goods: contents[1] && contents[1].data.order ? contents[1].data.order.goodsTitleAndNum : null,
									sellerRemark: contents[1] && contents[1].data.order && contents[1].data.order.sellerRemark ? contents[1].data.order.sellerRemark : '',
									tid: contents[1] && contents[1].data.order ? contents[1].data.order.tid : null,
									bigPen: contents[0].data.routingInfo ? contents[0].data.routingInfo.routeCode : null,
									packgeName: contents[0].data.routingInfo &&contents[0].data.routingInfo.consolidation ? contents[0].data.routingInfo.consolidation.name : '',
									printDate: utils.formatDate(current, '-', 'date'),
									recMan: rec.name,
									recPhone: contents[0].data.recipient ? rec.mobile == null ? rec.phone.replace(/♥/g, '*') : rec.mobile.replace(/♥/g, '*') : null,
									recAddress: rec.address ? rec.address.province + rec.address.city + rec.address.district + rec.address.detail : '',
									sendMan: sender.name || '',
									sendPhone: contents[0].data.sender ? sender.mobile == null ? sender.phone : sender.mobile : '',
									sendAddress: sender.address ? sender.address.province + sender.address.city + sender.address.district + sender.address.detail : '',
									printTime: utils.formatDate(current, '-', 'time'),
									weight: contents[0].data.order && contents[0].data.order.weight ? contents[0].data.order.weight / 1000 : '',
									collectionMoney: contents[0].data.order ? contents[0].data.order.collectionMoney : '',
									freightMoney: contents[0].data.order ? contents[0].data.order.freightMoney : '',
									topayMoney: contents[0].data.order ? contents[0].data.order.topayMoney : ''
                                };
								console.log('发送给打印机的参数：', order)
								let time = 0
								// if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime) {
								// 	time = app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime
								// 	console.log('打印间隔：', time)
								// 	setTimeout(async () => {
								// 		const ble = new BleUtil();
								// 		try {
								// 		    await ble.print(order, isIOS);
								// 		    printSuccess++;
								// 		} catch (e) {
								// 		    console.warn(e);
								// 		}
								// 	}, time)
								// } else {
								// 	const ble = new BleUtil();
								// 	try {
								// 	    await ble.print(order, isIOS);
								// 	    printSuccess++;
								// 	} catch (e) {
								// 	    console.warn(e);
								// 	}
								// }
								if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime) {
									time = app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime
								}
								console.log('打印间隔：', time)
                                if (isIOS) {
                                    const ble = new BleUtil();

                                    try {
										if (!time) {
											await ble.print(order, isIOS);
											printSuccess++;
										} else {
											setTimeout(async () => {
												await ble.print(order, isIOS);
												printSuccess++;
											}, time)
										}

                                    } catch (e) {
                                        console.warn(e);
                                    }
                                } else {

									try {
										if (!time) {
											const ble = new BleUtil();
											// andriodList.push(order);
											await ble.print([order], isIOS);
											printSuccess++;
										} else {
											setTimeout(async () => {
												const ble = new BleUtil();
												// andriodList.push(order);
												await ble.print([order], isIOS);
												printSuccess++;
											}, time)
										}
									} catch (e) {
									    console.warn(e);
									}
                                }
                            }
                        }
                    } //打印安卓订单

                    // if (!isIOS && andriodList.length > 0) {
                    //     printSuccess = andriodList.length;
                    //     const ble = new BleUtil();
                    //     ble.print(andriodList, isIOS);
                    // }

                    let msg = '打印失败';
                    var errList = printResult.errorList || [];
                    const errorCount = errList.length;
                    let errMsg = ''; //判断是否连接云打印

                    if (printSuccess > 0 &&app.globalData.store.getters.userLastPrinter.flag == 0) {
                        msg = '打印成功' + printResult.successOrdersNum + '条，失败' + printResult.failOrdersNum + '条';
                    } else {
                        if (errorCount > 0) {
                            // 云打印设备离线 提醒
                            errMsg = errList[0].message;

                            if (errMsg.indexOf('离线') !== -1) {
                                uni.showModal({
                                    title: '打印失败',
                                    content: `云打印机处于离线状态，请检查云打印机电脑软件是否正常登录，打印机是否正常工作`,
                                    cancelText: '换打印机',
                                    confirmText: '知道了',
                                    cancelColor: '#333333',
                                    confirmColor: '#3B95FA',
                                    success: function (res) {
                                        uni.hideLoading();

                                        if (res.confirm) {
                                            //
                                        } else if (res.cancel) {
                                            uni.navigateTo({
                                                url: '/pagesPackage/center/page/printerManagement/printerManagement'
                                            });
                                        }
                                    }
                                });
                                uni.hideLoading();
                                return;
                            }
                        }

                        printSuccess = orderIds.length - errorCount;
                        msg = '打印成功' + printResult.successOrdersNum + '条，失败' + printResult.failOrdersNum + '条' + (errMsg.length > 0 ? '\n原因:' + errMsg : '');
                    }

                    if (errorCount > 0) {
                        if (printResult.successOrdersNum === 0) {
                            let params = {
                                title: '提示',
                                content: msg,
                                confirmText: '失败订单',
                                confirmColor: '#3B95FA',
                                showCancel: false,
                                success: (res) => {
                                    uni.hideLoading();

                                    if (res.confirm) {
                                        uni.switchTab({
                                            url: '/pages/printing/printing'
                                        });
                                    } else if (res.cancel) {
                                        //
                                    }
                                }
                            };
                            console.log(errMsg);

                            if (errMsg.indexOf('面单余额已用完') !== -1) {
                                params.content = errMsg;
                                params.showCancel = true;
                                params.cancelText = '拨打电话';
                                params.cancelColor = '#333333';

                                params.success = (modalRes) => {
                                    if (modalRes.confirm) {
                                        uni.switchTab({
                                            url: '/pages/printing/printing'
                                        });
                                    } else if (modalRes.cancel) {
                                        uni.makePhoneCall({
                                            phoneNumber: errList[0].staffMobile
                                        });
                                    }
                                };

                                console.log(1231);
                            }

                            uni.showModal(params);
                        } else {
                            uni.showModal({
                                title: '提示',
                                content: msg,
                                cancelText: '失败订单',
                                confirmText: '成功订单',
                                cancelColor: '#333333',
                                confirmColor: '#3B95FA',
                                success: function (res) {
                                    if (printResult.successOrdersNum > 0) {
                                        if (that.orderList) {
                                            that.dataInitialization();
                                            that.selectNoPrintOrderList();
                                        }

                                        if (that.lists[0] && that.lists[0].isDetail) {
                                            uni.navigateBack({
                                                delta: 1
                                            });
                                        }
                                    }

                                    uni.hideLoading();

                                    if (res.confirm) {
                                        uni.navigateTo({
                                            url: '/pages/orderRecord/index?orderIds=' + JSON.stringify(orderIds)
                                        });
                                    } else if (res.cancel) {
                                        uni.switchTab({
                                            url: '/pages/printing/printing'
                                        });
                                    }
                                }
                            });
                        }
                    } else {
                        if (that.orderList) {
                            that.dataInitialization();
                            that.selectNoPrintOrderList();
                        }

                        uni.hideLoading();
                        uni.navigateTo({
                            url: '/pages/orderRecord/index?orderIds=' + JSON.stringify(orderIds)
                        });
                    } //判断打印机长连接设置是否开启，如果未开启状态 打印完成断开蓝牙连接

                    if (!app.globalData.store.getters.keepAlived) {
                        setTimeout(() => {
                            new BleUtil().closeBL();
                        }, 6000 * printResult.successOrdersNum);
                    } //事件监听蓝牙打印

                    utils.event.on('changeRepeatTag', () => {
                        uni.hideLoading();
                        return;
                    }); //如果云打印不要监听时间,初始化repeatTag,隐藏loading

                    if (app.globalData.store.getters.userLastPrinter.flag != 0) {
                        uni.hideLoading();
                    }

                    return;
                } //返回false,根据message内容判断(目前两种情况:1.云打印设备离线 2.发件人手机号未实名),提示不同弹窗

                if (res.message === '请设置默认寄件人地址') {
                    uni.navigateTo({
                        url: '/pagesPackage/sendAddressBook/sendAddressBook'
                    });
                }

                if (res.message.indexOf('未实名') > -1) {
                    uni.showModal({
                        title: '温馨提示',
                        content: `您的实名信息已失效，请重新
填写实名信息`,
                        cancelText: '取消',
                        confirmText: '去实名',
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: function (res) {
                            uni.hideLoading();

                            if (res.confirm) {
                                app.putPreloadData(
                                    'apply',
                                    Promise.all([
                                        getStaffInfoByCode({
                                            request: JSON.stringify({
                                                staffCode: that.express.expressNo
                                            })
                                        }),
                                        getCustomerUserInfo()
                                    ])
                                );
                                app.globalData.query = {};
                                uni.navigateTo({
                                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${that.express.expressNo}&from=realName`
                                });
                            } else if (res.cancel) {
                            }
                        }
                    });
                    return;
                }

                uni.showModal({
                    title: '提示',
                    content: res.message,
                    showCancel: false,
                    cancelColor: '#333333',
                    confirmColor: '#3B95FA',
                    success: function (res) {
                        if (res.message === '存在无发件人订单，请先设置默认寄件人！') {
                            if (res.confirm) {
                                uni.navigateTo({
                                    url: '/pagesPackage/sendAddressBook/sendAddressBook'
                                });
                            }
                        }

                        uni.hideLoading();
                    }
                }); // 打印结束 释放按钮

                app.globalData.isPrintOk = false;
            } catch (e) {
                console.warn('调用打印接口失败：', e);
            }
        }
    }
};

<template>
    <block>
		<view class="back-image">
			<image class="header-image" src="/pagesPackage/static/image/newOrder/bg@2x.png"></image>
		</view>
        <view class="wrapper">
            <!-- 寄 -->
            <i-address-card class="send" :address="send" @info="toEditSendInfo" @book="toSendAddressBook" />

            <!-- 已添加收件人数显示（大于1个才显示） -->
            <view class="receive-bar" v-if="receive.length > 1">
                <text class="receive-logo">收</text>
                <text class="count-tip">
                    已添加
                    <text style="color: #ff8a00">{{ receive.length }}</text>
                    个收件人
                </text>
                <view class="vertical-line-short"></view>
                <view class="address-book" @tap="toReceiveAddressBook">
                    <text>地址簿</text>
                </view>
            </view>

            <!-- 收 -->
			<i-address-card
				ref="receiveRef"
				    class="receive"
				    :logoText="receive.length <= 1 ? '收' : index + 1"
				    :address.sync="item"
				    :dataIndex="index"
				    @info="toEditReceiveInfo"
				    @book="toReceiveAddressBook"
				    @delete="deleteReceive"
				    @remark="editRemark"
				    @confirm="chooseGoodsInfo"
					v-for="(item, index) in receive"
				></i-address-card>

			<view class="add-receive-list">
				<view class="add-receive-single" @tap="toAddReceiveInfo">
					<image class="add-receive-single-image" src="/pagesPackage/static/image/newOrder/tianjia@2x.png"></image>
					<text class="add-receive-single-text">添加收件人</text>
				</view>
				<view class="add-receive-mul" @tap="toAddressAnalysis">
					<image class="add-receive-mul-image" src="/pagesPackage/static/image/newOrder/pil@2x.png"></image>
					<text class="add-receive-mul-text">批量识别地址</text>
				</view>
			</view>
            <!-- 添加收件人按钮 -->
<!--            <view class="add-receive" @tap="toAddReceiveInfo" v-if="receive[receive.length - 1].name && receive.length < 10">
                <text>添加收件人</text>
            </view> -->
            <!-- 添加收件人按钮 -->

            <!-- 智能填写 -->
<!--            <view @tap="toAddressAnalysis" :class="'intelligent-fill  '+(!receive[receive.length - 1].name || receive.length ? 'intelligent-fill-top-space' : '')">
                <view class="title">
                    <view>
                        批量粘贴解析地址信息
                        <text>（最多10条）</text>
                    </view>
                    <i-icon type="enter" :size="40" color="#999" style="display: flex" />
                </view>
            </view> -->
            <!-- 智能填写 -->

            <!-- 智能填写说明 -->
            <view class="intelligent-fill-explain" @tap="openExplain">
                <i-icon type="feedback" :size="34" color="#999999" style="display: flex" />
                <text>地址识别说明和示例</text>
            </view>
            <!-- 智能填写说明 -->

            <!-- 底部固定提交栏 -->
            <view class="submit-bar">
                <view class="submit-bar-config" @tap="handlePrintConfig">
                    <text>更多操作</text>
                    <image class="image" src="/static/pages/images/arrow-top.png"></image>
                </view>
                <view class="submit-bar-btn">
                    <view v-if="canSubmit" class="hobby-btn" @tap="submitOrder">{{ hobbyText }}</view>
                    <view v-else class="disable hobby-btn">{{ hobbyText }}</view>
					<view v-if="canSubmit" class="submit-btn" @tap="saveOrder">保存订单</view>
					<view v-else class="disable submit-btn">保存订单</view>
                </view>
            </view>
            <!-- 底部固定提交栏 -->

            <!-- 打印设置弹窗 -->
            <van-popup
                :show="printConfig"
                custom-class="popup"
                position="bottom"
                @touchmove.native.stop.prevent="touchmove"
                @close="closePrintConfig"
                @click-overlay="closePrintConfig"
            >
				<view class="print-setting">
					<view class="PrinterTotol">
						<text @tap="handleNowPrint" v-if="hobbyText!== '直接打印'">直接打印</text>
				        <text @tap="handleCourierShow" v-if="hobbyText!== '提交给快递员打印'">提交给快递员打印</text>
			            <text data-str="supplier" v-if="hobbyText!== '提交给供货商'" @tap="handleSupplierShow">提交给供货商</text>
					</view>
				    <view class="PrinterTotol close-btn">
				        <text class="cancel" @tap.stop.prevent="handlePrintConfig">取消</text>
				    </view>
				</view>

            </van-popup>

            <!-- 直接打印弹框 -->
            <i-popup borderStyle='border-radius: 22rpx 22rpx 0 0' :show="efaceShow" position="bottom" @close="closeEfaceShow" @touchmove.native.stop.prevent="catchtouchmove" custom-class="explain-popup-root">
                <view class="courierConfig">
                    <view class="title">
                        <text>获取面单</text>
						
                        <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeEfaceShow" />
                    </view>
                	<view class="courier-text" @tap="openEfaceTips">
                		<text>单号源</text>
						<image src="/static/images/wenhao@2x.png" class="help-image"></image>
<!-- 						<uni-icons type="help" size="15"></uni-icons> -->
                	</view>
                	<view class="courier-box">
						<scroll-view class="scroll-class" scroll-y="true">
							<view class="courier-list">
								<radio-group>
									<view v-for="(item, index) in efaceList" :key="index">
										<view class="courier-column">
											<view class="courier-column-left">
												<image v-if="item.type==='cainiao'" class="courier-iamge" src="/pagesPackage/static/image/eface/cainiao@2x.png"></image>
												<image v-else-if="item.type==='xie'" class="courier-iamge" src="/pagesPackage/static/image/eface/xie@2x.png"></image>
												<image v-else-if="item.type==='pu'" class="courier-iamge" src="/pagesPackage/static/image/eface/pu@2x.png"></image>
												<view class="courier-info">
													<view class="courier-name">
														<text class="eface-name" v-if="item.type==='pu' || item.type==='cainiao'" >{{item.expressName}}<text v-if="item.siteName">-{{item.siteName}}</text></text>
														<text class="eface-name" v-if="item.type==='xie'" >{{item.staffName}}<text v-if="item.staffSitename">-{{item.staffSitename}}</text></text>
														<image class="share-image" v-if="item.shareFrom" src="/pagesPackage/static/image/newOrder/xiang@2x.png"></image>
													</view>
													<view class="courier-id" v-if="item.type==='pu'">{{item.companyId}}</view>
													<view class="courier-id" v-else-if="item.type==='xie'">{{item.staffCode}}</view>
													<view class="courier-id" v-else-if="item.type==='cainiao'">{{item.shopName}}</view>
													<view class="eface-money" v-if="item.type==='cainiao'">余额：{{item.segmentInfo.sheetAmount}}</view>
													<view class="eface-money" v-else-if="item.type==='pu'">余额：{{item.electronicCount}}</view>
												</view>
											</view>
											<view class="courier-column-right">
												<radio style="transform:scale(0.8)" color="#3B95FA" :value="index" :checked="index === selectEface" @tap="radioChange(index)"/>
											</view>
										</view>
										<view class="increment-info" v-if="index === selectEface && (item.expressNo === 'SF')">
											<view class="increment-info-column">
												<view class="increment-info-column-left">月结（未勾选时默认其它支付方式，可直接打单）</view>
												<switch :checked="item.selectType" style="transform:scale(0.8)" color="#3B95FA" @change="event => selectTypeChange(event, item, index)" />
											</view>
										</view>
										<view class="increment-info" v-if="index === selectEface && item.segmentInfo.serviceInfos && item.segmentInfo.serviceInfos.length > 0">
											<view class="increment-info-title">增值服务<view class="trangle"></view></view>
											<view class="increment-info-column" v-if="item2.serviceType === 10 ||item2.serviceType === 11 ||item2.serviceType === 0 ||item2.serviceType === 15" v-for="(item2, index2) in item.segmentInfo.serviceInfos" :key="index2">
												<view class="increment-info-column-left">{{item2.serviceName}}</view>
												<view class="no-permission-text" v-if="!item2.power">无权限</view>
												<switch v-else :checked="item.isSelected" style="transform:scale(0.8)" color="#3B95FA" @change="event => incrementChange(event, item2, index2)" />
											</view>
										</view>
									</view>
									
								</radio-group>
							</view>
						</scroll-view>
                		
                	</view>
					<view class="bottom-btn-box">
						<button class="next-button" type="primary" @tap="goNext">下一步</button>
					</view>
                </view>
            </i-popup>
			<!-- 打印确认弹框 -->
            <i-popup borderStyle='border-radius: 22rpx 22rpx 0 0' :show="nowPrintShow" position="bottom" @close="closePrintShow" @touchmove.native.stop.prevent="catchtouchmove" custom-class="explain-popup-root">
                <view class="courierConfig">
					<scroll-view scroll-y="true" style="max-height: 100vh">
						<view class="title">
						    <text>打印确认</text>
							
						    <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closePrintShow" />
						</view>
						<view class="courier-text">
							<text>打印机设置</text>
						</view>
						<view class="print-box">
							<view class="print-column">
								<view class="print-column-left">
									<image class="print-image" src="/pagesPackage/static/image/newOrder/print.png"></image>
									<view class="print-name" v-if="!state.userLastPrinter">快去设置您的打印设备吧</view>
									<view class="print-name" v-else>{{ state.userLastPrinter.flag == '0' ? '蓝' : '云' }}{{ ' ' }}{{ state.userLastPrinter.deviceLabel }}</view>
								</view>
								<view class="print-column-right" @tap="printSelect">
									<view>{{state.connectedPrinter ? '已连接' : '去连接'}}</view>
									<uni-icons type="right" color="#999999" size="15"></uni-icons>
								</view>
							</view>
							<view class="print-column" @tap="goTemplate">
								<view class="print-column-left">
									<view class="print-name">选择打印模版</view>
								</view>
								<view class="print-column-right">
									<view>{{state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单'}}</view>
									<uni-icons type="right" color="#999999" size="15"></uni-icons>
								</view>
							</view>
							<view class="private-info" v-if="efaceList[selectEface].type !== 'cainiao'">
							    <view class="private-info-title">隐私服务<view class="trangle"></view></view>
							    <view class="private-info-column" v-for="(item, index) in privateList" :key="index">
							        <view class="private-info-column-left">{{item.label}}</view>
							        <switch style="transform:scale(0.8)" color="#3B95FA" :checked="item.checked" @change="event => incrementPrivatyChange(event, item, index)" />
							    </view>
							</view>
						</view>
						<view class="bottom-print-btn-box">
							<button class="print-pre-button" type="default" plain="true" @tap="goPreview">上一步</button>
							<button class="print-button" type="primary" @tap="submitOrderRequest('print')">立即打印</button>
						</view>
					</scroll-view>
                </view>
            </i-popup>
            <!-- 提交给快递员打印弹窗 -->
            <i-popup borderStyle='border-radius: 22rpx 22rpx 0 0' :show="courierShow" position="bottom" @close="closeCourierShow" @touchmove.native.stop.prevent="catchtouchmove" custom-class="explain-popup-root">
                <view class="courierConfig">
                    <view class="title">
                        <text>提交给快递员</text>
                        <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeCourierShow" />
                    </view>
					<view class="courier-text">
						业务员
					</view>
					<view class="courier-box">
						<scroll-view class="scroll-class" scroll-y="true">
							<view class="courier-list">
								<radio-group>
									<view v-for="(item, index) in courierList" :key="item.staffCode">
										<view class="courier-column">
											<view class="courier-column-left">
												<image class="courier-iamge" src="/pagesPackage/static/image/tx@2x.png"></image>
												<view class="courier-info">
													<view class="courier-name">
														<view class="eface-name">{{item.staffName}}</view>
													</view>
													<view class="courier-id">{{item.staffCode}}</view>
													
												</view>
											</view>
											<view class="courier-column-right">
												<radio style="transform:scale(0.8)" color="#3B95FA" :value="index" :checked="index===selectCourier" @tap="radioCourierChange(index)"/>
											</view>
										</view>
										<view class="increment-info" v-if="index===selectCourier && item.segmentInfo.serviceInfos && item.segmentInfo.serviceInfos.length > 0">
											<view class="increment-info-title">增值服务<view class="trangle"></view></view>
											<view class="increment-info-column" v-if="item2.serviceType === 10 ||item2.serviceType === 11 ||item2.serviceType === 0 ||item2.serviceType === 15" v-for="(item2, index2) in item.segmentInfo.serviceInfos" :key="index2">
												<view class="increment-info-column-left">{{item2.serviceName}}</view>
												<view class="no-permission-text" v-if="!item2.power">无权限</view>
												<switch v-else :checked="item.isSelected" style="transform:scale(0.8)" color="#3B95FA" @change="event => incrementCourierChange(event, item2, index2)" />
											</view>
										</view>
									</view>
									
								</radio-group>
							</view>
						</scroll-view>
					</view>
					<view class="bottom-btn-box">
						<button class="bottom-button" type="primary" @tap="submitOrderRequest('courier')">确认</button>
					</view>
                </view>
            </i-popup>

            <!-- 地址解析说明弹框 -->
            <i-popup :show="explainVisible" @close="closeExplain" @touchmove.native.stop.prevent="catchtouchmove" custom-class="explain-popup-root">
                <view class="explain-popup">
                    <text class="title">地址识别说明和示例</text>
                    <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeExplain" />
                    <view class="explain-info">
                        <text class="label">1</text>
                        <text class="text">复制地址信息到系统粘贴板中</text>
                    </view>
                    <image src="https://fscdn.zto.com/fs1/M01/F8/64/wKhBFV3TgvWAB66RAABInz_tfzA531.png" class="address-explain" />
                    <view class="explain-info" style="margin-bottom: 55rpx">
                        <text class="label">2</text>
                        <text class="text">打开中通快递管家小程序，在寄快递和新建地址时，粘贴到输入框会自动识别地址，无需再手动输入。</text>
                    </view>
                    <view class="explain-info">
                        <text class="label">3</text>
                        <text class="text">输入多个地址需要使用分号“；”隔开。</text>
                    </view>
                </view>
            </i-popup>
            <!-- 地址解析说明弹框 -->

            <!-- 粘贴板地址解析弹窗 -->
            <i-popup :show="copyDialogVisible" @close="handleCopyDialog" @touchmove.native.stop.prevent="catchtouchmove" custom-class="explain-popup-root">
                <view class="copy-dialog-popup">
                    <view class="title">粘贴板的地址是否作为收件地址</view>
                    <view class="copy-dialog-body" @tap="editCopyAddress">
                        <view>
                            <text>姓 名：</text>
                            <text :class="copyData.handle.name ? '' : 'errorcolor'">{{ copyData.handle.name || '请输入姓名' }}</text>
                        </view>
                        <view>
                            <text>电 话：</text>
                            <text :class="errorCopyPhone ? 'errorcolor' : ''">{{ copyData.handle.phone || '请输入手机号' }}</text>
                        </view>
                        <view>
                            <text>省市区：</text>
                            <text :class="errorCopyAddress ? 'errorcolor' : ''">
                                {{ copyData.handle.province ? copyData.handle.province + '-' + copyData.handle.city + '-' + copyData.handle.district : '请选择省市区' }}
                            </text>
                        </view>
                        <view class="wordWarp">
                            <text>详细地址：</text>
                            <text :class="!copyData.handle.address || copyData.handle.address.length < 4 || copyData.handle.address.length > 50 ?  'errorcolor' : ''">{{ !copyData.handle.address ? '请输入详细地址' : copyData.handle.address.length < 4 || copyData.handle.address.length > 50 ? '详细地址必须在4-50个汉字之间' : copyData.handle.address }}</text>
                        </view>
                    </view>
                    <view class="copy-dialog-foot">
                        <view class="no-use" @tap="closeCopyDialog">暂不使用</view>
                        <view class="use" @tap="handCopyData">{{ useText }}</view>
                    </view>
                </view>
            </i-popup>
            <!-- 粘贴板地址解析弹窗 -->
        </view>

        <!-- 提交给供货商 -->
        <i-popup
            :show="supplierVisible"
            custom-class="popup"
            position="bottom"
            @touchmove.native.stop.prevent="touchmove"
            @close="closeSupplierPopup"
            @click-overlay="closeSupplierPopup"
        >
            <view class="printConfig">
                <view class="title">
                    <text>供货商设置</text>
                    <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeSupplierPopup" />
                </view>
                <view class="configlist" @tap="selectSupplier">
                    <text>供货商</text>
                    <view class="printValue">
                        <text :class="supplierItem.userName || supplierItem.wxNickname ? 'courierColor' : ''">
                            {{ !supplierItem ? '请选择供货商' : (supplierItem.userName || supplierItem.wxNickname) + ' ' + supplierItem.companyName }}
                        </text>
                        <i-icon type="enter" :size="40" color="#999" style="display: flex" />
                    </view>
                </view>
                <view class="submit-btn" @tap="submitOrderRequest('supplier')">确定</view>
            </view>
        </i-popup>

        <!-- 授权弹窗 -->
        <van-popup :show="authVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeAuthPopup" @click-overlay="closeAuthPopup">
            <view class="authPrinterTotol">
                <view class="closePopup" @tap="closeAuthPopup">x</view>
                <view class="authText">欢迎使用中通快递管家</view>
                <button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
                    <image src="/static/images/wxIco.png" class="wxIco"></image>
                    <view>微信授权</view>
                </button>
            </view>
        </van-popup>
        <!-- 单号源说明弹窗 -->
        <van-popup :show="efaceTipsVisible" borderClass="pop-bottom-border-radius" customClass="pop-important" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeEfaceTips" @click-overlay="closeEfaceTips">
            <view class="eface-tips">
                <view class="title">					<text>单号源</text>
					<i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeEfaceTips" />
				</view>
				<view class="eface-content">
					<scroll-view scroll-y="true" class="eface-scroll">
						<view class="eface-content-text">
							一、单号源是什么？有哪些类型？
						</view>
						<view class="eface-content-text">
							单号源是商家和物流公司合作的电子面单账号，向商家提供的打单发货所需要的面单服务。目前快递管家小程序支持单号源包括普通电子面单、协议快递员、菜鸟电子面单。您也可以登录快递管家网页端https://yundadan.zto.com，享受更多如抖音、京东、快手等电子面单服务
						</view>
						<view class="eface-content-text">
							二、支持哪些物流公司的电子面单？
						</view>
						<view class="eface-content-text">
							快递管家支持多家物流公司打单发货，如中通快递、顺丰快递、申通快递、圆通快递、韵达快递、EMS、宅急送、百世快递等等。
						</view>
						<view class="eface-content-text">三、中通电子面单支持哪些服务</view>
						<view class="eface-content-text">1、标快：适合时效和服务要求较高的客户，我们对运输时效有承诺、派前联系客户确定派送方式、若需理赔可急速解决</view>
						<view class="eface-content-text">2、特快：适合对时效要求极高的客户，包裹走航空线路，最快可实现当日达</view>
						<view class="eface-content-text">3、代收：适合买卖双方需要担保方的情况，中通代您向客户收取货款，可选择1天或3天自动回款到您的账户，回款状态和账目实时可查，打消买卖双方的交易顾虑</view>
						<view class="eface-content-text">4、保价：适合价格较高，对安全性要求较高的客户，我们承诺保丢报损</view>
						<view class="eface-content-text">5、到付：适合买家承担物流费费用的场景</view>
						<view class="eface-content-text">6、尊享：适合服务要求较高的客户，派前联系客户确定派送方式、售后服务优先保障</view>
						<view class="eface-content-text">7、签单返还：适合文件等资料签收并返回的场景，保障往返运输的时效以及包裹的安全</view>
						<view class="eface-content-text">更多服务介绍，可以在登录快递管家网点端https://yundadan.zto.com ，在基础设置-电子面单-增值服务申请 中可以看到详情的服务介绍，并支持在线申请权限。后面小程序也将支持增值权限申请，敬请关注。</view>
					</scroll-view>
				</view>
            </view>
        </van-popup>
        <!-- 打印设备列表 -->
        <van-popup :show="printerListVisible" custom-class="popup" position="center" @touchmove.native.stop.prevent="touchmove" @click-overlay="onClosePrinterList">
            <printerList v-if="printerListVisible" @close="onClosePrinterList" @linkPrinter="onLinkPrinter"></printerList>
        </van-popup>
    </block>
</template>

<script>
import iPopup from '@/components/popup/index';
import iIcon from '@/components/icon/index';
import iAddressCard from '@/components/addressCard/index';
import vanPopup from '../../components/popup/index';
import printerList from '../../pages/components/printerList/printerList';
import {
    addOrderMiniNew,
    getDefaultSendAddress,
    selectOrderInfoV2,
    parseAddress,
    setUserHobby,
    getUserHobby,
    zztOrderNumberBat,
    printOrders,
    doPrint,
    wxGetUserInfo,
    login,
    setBuriedPoint,
    miniappLogin,
    wxLogin,
    sumbitProxyOrder,
    getStaffInfoByCode,
    getCustomerUserInfo,
    getEorderSetting,
    cloudPrintScan,
	queryShareAccount,
	getUserElectrialInfoMini
} from '../../utils/service';
import regeneratorRuntime from '../../libs/regenerator';
import { isBlank, isMobile, isMobileOrTel, validateAddress, parseAddAddress, changeTel } from '../../utils/util';
import { BleUtil } from '../../service/blePrinter.js';
import { userSettingTemplage } from '../../utils/data_manager';
const app = getApp();
const helpUrl =
	'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247485002&idx=1&sn=2bd10ed6bdda6f28a490b09bfa374281&chksm=ebe5def6dc9257e0f626008c2df7050e6f1c98b0659b63daeb7d3e679d76d8cfecc83a8ed7d5&token=1185554619&lang=zh_CN#rd';
const utils = require('../../utils/util');

const bleUtil = new BleUtil();
export default {
    components: {
        iPopup,
        iIcon,
        iAddressCard,
        vanPopup,
        printerList
    },
    data() {
        return {
			efaceTipsVisible: false,
            send: {},

            // 寄件信息
            receive: [
                {
                    goodsType: '生活用品',
                    // 物品类型
                    packageCount: 1,
                    // 数量
                    weight: 1,
                    // 重量
                    remark: '' // 备注
                }
            ],

            // 收件信息容器（可以多个收件人）
            explainVisible: false,

            // 是否显示地址识别说明和示例弹窗
            canSubmit: false,

            // 底部提交按钮是否可用（收、寄件信息完整时可用）
            copyDialogVisible: false,

            // 是否显示粘贴板地址解析弹窗
            useText: '完善信息',

            // 粘贴板按钮文本提示（动态的）
            errorCopyPhone: false,

            // 拷贝的手机号是否出错
            errorCopyAddress: false,

            // 拷贝的地址号是否出错
            copyData: {
                original: '',
                handle: {
                    name: false,
                    phone: '',
                    province: false,
                    city: '',
                    district: '',
                    address: false
                }
            },

            // 拷贝的数据
            printConfig: false,

            // 是否显示打印设置弹框
            nowPrintShow: false,

            // 是否显示直接打印弹框
            courierShow: false,

            // 是否显示提交给快递员打印弹窗
            hobbyText: '直接打印',

            // 底部固定栏右边按钮文本（动态改变的）
            courierItem: null,

            // 上次打印时 协议快递员信息
            faceAccount: null,

            // 上次打印时 电子面单信息（用户如果重新选择了电子面单，则该值会变化）
            printerItem: null,

            // 打印机配置
            submitResult: [],

            // 提交后返回的数据
            orderDataIsUse: false,

            // 订单数据是否已经使用（就是是否下过单了）
            authVisible: false,

            // 是否弹出微信信息授权弹窗
            supplierVisible: false,

            // 供货商弹窗状态控制
            supplierItem: null,

            // 选择的供货商信息
            settingState: {
                bindEorder: true,
                // 是否绑定电子面单
                bindStaff: true,
                // 是否绑定业务员
                bindSupplier: true // 是否绑定供货商
            },

            // 用户设置状态，用来控制点击“打印设置”操作表的功能列表
            printTemplate: null,

            //打印模版
            //打印机列表弹窗
            printerListVisible: false,

            state: {
                userLastPrinter: false,
                connectedPrinter: false
            },
			selectCourier: '',
			courierList: [],
			efaceList: [],
			selectEface: '',
			efaceShow: false,
			privateList: [{
				label: '寄件人电话加密',
				value: 1,
				checked: false
			},{
				label: '收件人电话加密',
				value: 2,
				checked: false
			},{
				label: '寄件人姓名加密',
				value: 3,
				checked: false
			},{
				label: '收件人姓名加密',
				value: 4,
				checked: false
			}],
			noClick: true
        };
    },
    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
            return;
        }
		this.getEfaceList()
        if (options.info) {
            // 打印详情页面点击再寄一单进入该页面
            const info = JSON.parse(options.info); // 订单唯一标识符

            const id = info.id; // 订单所在店铺的唯一标识符

            const shopId = info.shopId;
            this.getOrderInfo(id, shopId);
        } else {
            // 上次用户使用的蓝牙打印机信息
            app.globalData.store.dispatch('setState', {
                userLastPrinter: uni.getStorageSync('userLastPrinter')
            }); // 获取寄件模块用户设置

            getEorderSetting({}).then((res) => {
                if (res.status) {
                    // 打印设置各个功能的状态动态改变之前的打印设置功能是否能继续使用
                    const settingStateObj = {
                        直接打印: res.result.bindEorder,
                        提交给快递员打印: res.result.bindStaff,
                        提交给供货商: res.result.bindSupplier
                    };
                    this.setData({
                        hobbyText: settingStateObj[this.hobbyText] ? this.hobbyText : '直接打印',
                        settingState: res.result
                    });
                }
            }); // 获取用户上次打印偏好设置

            // getUserHobby({
            //     mode: '1'
            // }).then((res) => {
            //     if (res.status) {
            //         console.log(res);
            //         const hobbyObj = {
            //             0: '直接打印',
            //             1: '提交给快递员打印',
            //             3: '提交给供货商'
            //         };
            //         this.setData({
            //             faceAccount: {
            //                 sheetAccount: res.result.sheetAccount,
            //                 electronicType: res.result.electronicType === 0 ? 4 : res.result.electronicType,
            //                 sheetCompany: res.result.sheetCompany,
            //                 shareId: res.result.shareId || null
            //             },
            //             courierItem: {
            //                 staffName: res.result.staffName,
            //                 staffCode: res.result.staffCode,
            //                 payType: res.result.payType
            //             },
            //             hobbyText: hobbyObj[res.result.preferenceValue]
            //         });
            //     }
            // }); // 判断是否有未打单的数据，如果有则显示

            const orderData = uni.getStorageSync('orderData');

            if (orderData.send) {
                this.setData(
                    {
                        send: orderData.send,
                        receive: orderData.receive
                    },
                    () => {
                        this.setData({
                            canSubmit: this.validateOrderInfo()
                        });
                    }
                );
            } else {
                // 获取默认寄件人
                this.getDefaultSendAddress();
            }
        }
    },
    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {},
    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
		let pages = getCurrentPages();
		    let currPage = pages[pages.length-1];
			if(currPage.data.receive == undefined || currPage.data.receive == ''){
				
			}else{

				// console.log(this.receive)
				this.receive = currPage.data.receive
				this.$nextTick(() => {
					this.$set(this, 'receive', currPage.data.receive)
					// this.receive = currPage.data.receive
					console.log(this.receive)
				})
			}
			if(currPage.data.send == undefined || currPage.data.send == '' || currPage.data.send.name == undefined){
				
			}else{
				this.send = {...currPage.data.send}
				// console.log(this.send)
				// this.$nextTick(() => {
				// 	this.$set(this, 'send', currPage.data.send)
				// 	// this.send = currPage.data.send
				// 	console.log(this.send)
				// })
			}
		    if(currPage.data.faceAccount == undefined || currPage.data.faceAccount == ''){
				
		    }else{
		        this.faceAccount = currPage.data.faceAccount
		    }
			if(currPage.data.supplierItem == undefined || currPage.data.supplierItem == ''){
				
			}else{
			    this.supplierItem = currPage.data.supplierItem
			}
			if(currPage.data.courierItem == undefined || currPage.data.courierItem == ''){
				
			}else{
			    this.courierItem = currPage.data.courierItem
			}
			// this.faceAccount = uni.getStorageSync('selectedAccount')
			// this.supplierItem =uni.getStorageSync('selectedSupplier')
			// this.courierItem =uni.getStorageSync('selectedCourier')
        this.onShowClone3389();
    },
    /**
     * 生命周期函数--监听页面卸载
     */
    onUnload: function () {
        if (this.orderDataIsUse) {
            uni.removeStorage({
                key: 'orderData'
            });
            return;
        }

        if (this.receive[0].name) {
            uni.setStorage({
                key: 'orderData',
                data: {
                    send: this.send,
                    receive: this.receive
                }
            });
        } else {
            uni.removeStorage({
                key: 'orderData'
            });
        }
    },
    methods: {
		openEfaceTips() {
			this.efaceTipsVisible = true
		},
		closeEfaceTips() {
			this.efaceTipsVisible = false
		},
		handleSupplierShow() {
			this.closePrintConfig();
			this.setData({
			    supplierVisible: !this.supplierVisible
			});
		},
		goTemplate() {
			// 进入模板管理页面
			uni.navigateTo({
			    url: '/pagesPackage/sheetTemplate/sheetTemplate?from=print'
			});
		},
		closeEfaceShow() {
			this.efaceShow = false
		},
		goPreview() {
			this.efaceShow = true
			this.nowPrintShow = false
		},
		goNext() {
			if (this.selectEface === null || this.selectEface === '') {
				uni.showToast({
				    title: '请选择电子面单',
				    icon: 'none',
				    mask: true
				});
				return;
			}
			const serviceInfos = this.efaceList[this.selectEface].segmentInfo ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || [] : []
			const selectedService = serviceInfos.filter(i => { return i.isSelected }).map(j => j.serviceType)
			console.log(selectedService)
			if ((selectedService.includes(10) && selectedService.includes(11)) || (selectedService.includes(0) && selectedService.includes(11)) || (selectedService.includes(10) && selectedService.includes(0))) {
				uni.showModal({
					title: '提示',
					content: '尊享，标快和特快互斥，只能选择一种增值进行打印',
					confirmText: '我知道了',
					showCancel: false,
					confirmColor: '#3B95FA',
					success(res) {
						if (res.confirm) {
						} else if (res.cancel) {
						}
					}
				});
				return;
			}
			this.efaceShow = false
			this.nowPrintShow = true
		},
		/**
		 * 查询协议列表
		 */
		getEfaceList: async function () {
			if (!this.handleUserAuth()) {
			    return;
			}
		    uni.showLoading({
		        title: '加载中',
		        mask: true
		    });
			// const shareAccount = await queryShareAccount({
			//     shareSheetUseDto: JSON.stringify({
			// 		useUserId: app.globalData.store.getters.userId
			// 	})
			// });
			// let shareFaceList = [];
   //          if (shareAccount.status) {
   //              shareFaceList = shareAccount.result || [];
   //          }

		    getUserElectrialInfoMini({
				callChannel: 'miniApp'
			}).then((res) => {
					uni.hideLoading();
		            if (res.status) {
						// const shareFace =  shareFaceList.filter(item => { return item.sheetType === 1}).map(i => {
						// 	return {...i, type: 'puShare'}
						// })
						// const courierShare =  shareFaceList.filter(item => { return item.sheetType !== 1}).map(i => {
						// 	return {...i, type: 'xieShare'}
						// })
						const offlineSheetInfoList = res.result.offlineSheetInfoList.map(item => {
							return {...item, type: 'pu'}
						})
						const customerProtocolInfos = res.result.customerProtocolInfos.map(item => {
							return {...item, type: 'xie'}
						})
						const taoBaoSheetInfoResponse = res.result.taoBaoSheetInfoResponse.taoBaoSheetInfo4PrintVOS.map(item => {
							return {...item, type: 'cainiao'}
						})
		                this.efaceList = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse]
						this.courierList = [...res.result.customerProtocolInfos.filter(i => { return !i.shareFrom })]
		            } else {
		                uni.showToast({
		                    title: res.message,
		                    icon: 'none',
		                    mask: true
		                });
		            }
		        })
		        .catch((err) => {
					uni.hideLoading();
		            console.warn('查询电子面单列表出错', err);
		        });
		},
		radioCourierChange(index) {
			if (this.selectCourier === index) {
				this.selectCourier = null
			} else {
				this.selectCourier = index
			}
		},
		radioChange(index) {
			if (this.selectEface === index) {
				this.selectEface = null
			} else {
				this.selectEface = index
			}
			this.privateList = [{
				label: '寄件人电话加密',
				value: 1,
				checked: false
			},{
				label: '收件人电话加密',
				value: 2,
				checked: false
			},{
				label: '寄件人姓名加密',
				value: 3,
				checked: false
			},{
				label: '收件人姓名加密',
				value: 4,
				checked: false
			}]
		},
		incrementPrivatyChange(e, item, index) {
			this.$nextTick(() => {
				this.$set(item, 'checked', e.detail.value)
				this.privateList[index] = item
				console.log(this.privateList)
			})
		},
		incrementCourierChange(e, item, index) {
			this.$nextTick(() => {
				// this.$set(item, 'isSelected', e.detail.value)
				this.courierList[this.selectCourier].segmentInfo.serviceInfos[index].isSelected = e.detail.value
				const selectedService = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(i => { return i.isSelected }).map(j => j.serviceType)
				console.log(selectedService)
				if ((selectedService.includes(10) && selectedService.includes(11)) || (selectedService.includes(0) && selectedService.includes(11)) || (selectedService.includes(10) && selectedService.includes(0))) {
					uni.showModal({
						title: '提示',
						content: '尊享，标快和特快互斥，只能选择一种增值进行打印',
						confirmText: '我知道了',
						showCancel: false,
						confirmColor: '#3B95FA',
						success(res) {
							if (res.confirm) {
							} else if (res.cancel) {
							}
						}
					});
				}
			})
		},
		selectTypeChange(e, item, index) {
			this.$nextTick(() => {
				this.$set(item, 'selectType', e.detail.value)
				this.efaceList[this.selectEface] = item
				console.log(this.efaceList[this.selectEface])
			})
		},
		incrementChange(e, item, index) {
			this.$nextTick(() => {
				// this.$set(item, 'isSelected', e.detail.value)
				this.efaceList[this.selectEface].segmentInfo.serviceInfos[index].isSelected = e.detail.value
				console.log(this.efaceList[this.selectEface])
				console.log(this.courierList)
				const selectedService = this.efaceList[this.selectEface].segmentInfo.serviceInfos.filter(i => { return i.isSelected }).map(j => j.serviceType)
				console.log(selectedService)
				if ((selectedService.includes(10) && selectedService.includes(11)) || (selectedService.includes(0) && selectedService.includes(11)) || (selectedService.includes(10) && selectedService.includes(0))) {
					uni.showModal({
						title: '提示',
						content: '尊享，标快和特快互斥，只能选择一种增值进行打印',
						confirmText: '我知道了',
						showCancel: false,
						confirmColor: '#3B95FA',
						success(res) {
							if (res.confirm) {
							} else if (res.cancel) {
							}
						}
					});
				}
			})
		},
        /**
         * 生命周期函数--监听页面显示
         */
        onShowClone3389: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                return;
            }
			// this.send = uni.getStorageSync('invitationOrderSend');
			// this.$nextTick(function(){
			// 	this.receive = uni.getStorageSync('newOrderRecieve') || this.receive;
			// 	console.log(this.receive)
			// })
			this.state = this.$store.getters

            this.handleCopyShow();
            this.setData({
                canSubmit: this.validateOrderInfo()
            });
        },

        /**
         * 跳转到编辑寄件人信息页面
         */
        toEditSendInfo: function () {
            console.log(this.send);
            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=1&address=${encodeURIComponent(JSON.stringify(this.send))}`
            });
        },

        /**
         * 跳转到寄件人地址簿页面
         */
        toSendAddressBook: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: `/pagesPackage/sendAddressBook/sendAddressBook?mode=1&address=${encodeURIComponent(JSON.stringify(this.send))}`
            });
        },

        // 选择供货商
        selectSupplier: function () {
            uni.navigateTo({
                url: `/pagesPackage/agentModel/mySupplier/mySupplier`
            });
        },

        // 确认提交给供货商
        submitSupplierConfig: async function () {
            this.closeSupplierPopup();
            let submitResult = this.submitResult;
            let successCount = 0;
            let failCount = 0;
            let that = this;
            let errorMessage = '';
            const bb = submitResult.map(async (item, index) => {
                if (item) {
                    await sumbitProxyOrder({
                        submitOrderRequest: JSON.stringify({
                            id: item.orderId,
                            relationId: this.supplierItem.id
                        })
                    }).then((res) => {
                        if (res.status) {
                            console.log(res);
                            successCount += 1;
                        } else {
                            failCount += 1;
                            errorMessage = res.message;
                        }
                    });
                }
            });
            await Promise.all(bb);

            if (successCount === 0) {
                uni.navigateTo({
                    url: `/pages/submitResult/index?navigationTitle=提交给供货商&title=订单提交给供货商失败&errorMessage=${errorMessage}`
                });
            } else {
                uni.navigateTo({
                    url: `/pages/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=${successCount}&failNum=${failCount}`
                });
            }
        },

        // 关闭供货商弹窗
        closeSupplierPopup: function () {
            this.setData({
                supplierVisible: false
            });
        },

        /**
         * 打印设置提交
         */
        submitPrintConfig: function (e) {
            // 事件触发时传入参数
            const str = e.currentTarget.dataset.str;
            console.log(str);
            let params = {
                mode: '1'
            };
            let obj = {
                courier: '提交给快递员打印',
                print: '直接打印',
                submit: '提交',
                supplier: '提交给供货商'
            }; // 关闭“打印设置”点击出来的功能操作列表

            this.closePrintConfig();

            if (str === 'courier') {
                // 提交给快递员打印 -> "确定"
                this.closeCourierShow();
                params.preferenceValue = '1';

                if (this.courierItem) {
                    if (!this.courierItem.staffName || !this.courierItem.staffCode) {
                        uni.showToast({
                            title: '请选择协议快递员',
                            icon: 'none',
                            mask: true
                        });
                        return;
                    }
                } else {
                    uni.showToast({
                        title: '请选择协议快递员',
                        icon: 'none',
                        mask: true
                    });
                    return;
                }

                params.staffName = this.courierItem.staffName;
                params.staffCode = this.courierItem.staffCode;
                params.shareId = null;
            } else if (str === 'print') {
                // 直接打印 -> 打印设置弹框 -> “确定”按钮点击触发
                this.closePrintShow();
                params.preferenceValue = '0';

                if (this.faceAccount) {
                    params.sheetAccount = this.faceAccount.sheetAccount;
                } else {
                    params.sheetAccount = '';
                }

                if (this.faceAccount) {
                    params.sheetCompany = this.faceAccount.sheetCompany;
                } else {
                    params.sheetCompany = '';
                }

                if (this.faceAccount) {
                    params.shareId = this.faceAccount.shareId;
                } else {
                    params.shareId = '';
                }

                if (this.faceAccount) {
                    params.electronicType = this.faceAccount.electronicType;
                } else {
                    params.electronicType = null;
                }
            } else if (str === 'submit') {
                // 提交
                params.preferenceValue = '2';
            } else if (str === 'supplier') {
                // 提交给供货商
                params.preferenceValue = '3';
            } // 存储偏好设置

            setUserHobby({
                request: JSON.stringify(params)
            }).then((res) => {
                if (res.status) {
                    uni.showToast({
                        title: '打印设置提交成功',
                        icon: 'none',
                        mask: true
                    });
                    this.setData({
                        hobbyText: obj[str]
                    });
                } else {
                    uni.showToast({
                        title: res.message,
                        icon: 'none',
                        mask: true
                    });
                }
            });
        },

        // 快递员选择
        courierSelect: function () {
            uni.navigateTo({
                url: `/pagesPackage/staffList/staffList?from=newOrder`
            });
        },

        // 快递员弹窗开关
        handleCourierShow: function () {
            this.closePrintConfig();
			uni.showLoading({
				title: '加载中',
				mask: true
			})
			this.courierList = []
			getUserElectrialInfoMini({
				callChannel: 'miniApp'
			}).then((res) => {
					uni.hideLoading();
			        if (res.status) {
						this.courierList = [...res.result.customerProtocolInfos.filter(i => { return !i.shareFrom })]
						if (this.courierList.length === 0) {
							uni.showModal({
								title: '提示',
								content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
								confirmText: '操作指南',
								cancelColor: '#333333',
								confirmColor: '#3B95FA',
							
								success(res) {
									if (res.confirm) {
										uni.navigateTo({
											url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
										});
									} else if (res.cancel) {
									}
								}
							});
							return false;
						} else {
							this.setData({
							    courierShow: !this.courierShow
							});
						}
			        } else {
			            uni.showToast({
			                title: res.message,
			                icon: 'none',
			                mask: true
			            });
			        }
			    })
			    .catch((err) => {
					uni.hideLoading();
			        console.warn('查询协议快递员列表出错', err);
			    });
			
        },

        // 关闭快递员弹窗
        closeCourierShow: function () {
            this.setData({
                courierShow: false
            });
        },

        /**
         * 打印机选择
         */
        printSelect: function () {
            // 进入打印机管理页面
            uni.navigateTo({
                url: `/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder`
            });
        },

        /**
         * 电子面单选择
         */
        numberSelect: function () {
            // 进入电子面单账号管理页面
            uni.navigateTo({
                url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount?from=newOrder`
            });
        },

        // 打开直接打印弹窗
        handleNowPrint: function () {
            this.handlePrintConfig();
			if (!this.efaceList || this.efaceList.length === 0) {
				uni.showModal({
					title: '提示',
					content: '您还没有可以使用的中通快递电子面单账号，请先设置电子面单账号',
					confirmText: '新增网点',
					cancelText: '添快递员',
					cancelColor: '#333333',
					confirmColor: '#3B95FA',
				
					success(res) {
						if (res.confirm) {
							uni.navigateTo({
								url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
							});
						} else if (res.cancel) {
							uni.navigateTo({
								url: `/pagesPackage/staffList/staffList`
							});
						}
					}
				});
				return false;
			}
            this.setData({
                efaceShow: true
            });
        },

        // 关闭直接打印弹窗
        closePrintShow: function () {
            this.setData({
                nowPrintShow: false
            });
        },

        // 关闭打印设置
        closePrintConfig: function () {
            this.setData({
                printConfig: false
            });
        },

        // 打印设置开关
        handlePrintConfig: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            this.setData({
                printConfig: !this.printConfig
            });
        },

        // 用户进入当前页的粘贴板提示
        handleCopyShow: function () {
            uni.getClipboardData({
                success: (copyText) => {
                    if ((copyText.data === uni.getStorageSync('copyData') && uni.getStorageSync('isUseCopyData')) || !copyText.data) {
                        return;
                    }

                    parseAddress({
                        address: copyText.data
                    }).then((res) => {
                        if (res.status) {
                            const item = res.result[0];
							parseAddAddress(item.address)

                            if (!(item.address && item.address.province && item.address.city && item.address.county)) {
                                return;
                            }

                            let temp = {
                                name: item.name,
                                phone: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone,
                                province: item.address.province,
                                city: item.address.city,
                                district: item.address.county,
                                address: item.address.detail,
                                goodsType: '生活用品',
                                packageCount: 1,
                                weight: 1,
                                remark: ''
                            };

                            if (validateAddress(item.address.province, item.address.city, item.address.county) !== '') {
                                temp.province = '';
                                temp.city = '';
                                temp.district = '';
                                this.setData({
                                    errorCopyAddress: true,
                                    useText: '完善信息'
                                });
                            } else {
                                this.setData({
                                    errorCopyAddress: false
                                });
                            }

                            if (!isMobile(temp.phone) && !isMobileOrTel(temp.phone)) {
                                this.setData({
                                    errorCopyPhone: true,
                                    useText: '完善信息'
                                });
                            } else {
                                this.setData({
                                    errorCopyPhone: false
                                });
                            }

                            if (isBlank(temp.name) || isBlank(temp.address)) {
                                this.setData({
                                    useText: '完善信息'
                                });
                            }

                            if (
                                validateAddress(item.address.province, item.address.city, item.address.county) === '' &&
                                (isMobile(item.phone) || isMobileOrTel(item.phone)) &&
                                !isBlank(temp.name) &&
                                !isBlank(temp.address) && temp.address.length > 4 && temp.address.length < 50
                            ) {
                                this.setData({
                                    errorCopyAddress: false,
                                    errorCopyPhone: false,
                                    useText: '确认使用'
                                });
                            }

                            this.handleCopyDialog();
                            this.setData({
                                copyData: {
                                    original: copyText.data,
                                    handle: temp
                                }
                            });
                            return;
                        }
                    });
                }
            });
        },

        /***
         * 粘贴板弹窗开关
         *
         * **/
        handleCopyDialog: function () {
            this.setData({
                copyDialogVisible: !this.copyDialogVisible
            });
        },

        // 关闭粘贴板弹窗
        closeCopyDialog: function () {
            uni.setStorage({
                key: 'copyData',
                data: this.copyData.original
            });
            uni.setStorage({
                key: 'isUseCopyData',
                data: true
            });
            this.handleCopyDialog();
        },

        // 编辑粘贴板信息
        editCopyAddress: function () {
            this.closeCopyDialog();
            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=2&index=copy&address=${encodeURIComponent(JSON.stringify(this.copyData.handle))}`
            });
        },

        /***
         * 处理粘贴板数据
         * **/
        handCopyData: function () {
            const data = this;

            if (data.useText === '完善信息') {
                this.editCopyAddress();
            }

            if (data.useText === '确认使用') {
                let receive = [...this.receive];
                if (receive[0].name) {
                    receive.push(this.copyData.handle);
                } else {
                    receive = [this.copyData.handle];
                }
				this.receive = receive
				this.canSubmit = true
                // this.setData({
                //     receive: receive,
                //     canSubmit: true
                // });
                this.closeCopyDialog();
            }
        },

        /**
         * 删除当前收件人
         */
        deleteReceive: function (e) {
            let receive = [...this.receive];
            receive.splice(e.index, 1);
            this.setData({
                receive: receive
            });
			this.$forceUpdate()
			console.log(this.receive)
        },

        /**
         * 绑定用户输入的备注
         */
        editRemark: function (e) {
            const remark = `receive[${e.index}].remark`;
            this.receive[e.index].remark = e.detail.value;
        },

        /**
         * 选择物品信息
         */
        chooseGoodsInfo: function (e) {
			const rec = [...this.receive]
			this.setData({
				receive: []
			})
            const index = e.index;
            const packageCount = `receive[${index}].packageCount`;
            const goodsType = `receive[${index}].goodsType`;
            const weight = `receive[${index}].weight`;
            const cod = `receive[${index}].cod`;
			rec[index].cod = e.detail.cod;
			rec[index].weight = e.detail.weight;
			rec[index].goodsType = e.detail.goodsType;
			rec[index].packageCount = e.detail.packageCount;
			rec[index].daishouMoney = e.detail.daishouMoney;
			rec[index].baojiaMoney = e.detail.baojiaMoney;
			rec[index].daofuMoney = e.detail.daofuMoney;
			this.$nextTick(() => {
				this.setData({
					receive: rec
				})
			})
			// this.$forceUpdate()
			// this.$set(this.receive[index], 'cod', e.detail.cod)
			// this.$set(this.receive[index], 'weight', e.detail.weight)
			// this.$set(this.receive[index], 'goodsType', e.detail.goodsType)
			// this.$set(this.receive[index], 'packageCount', e.detail.packageCount)
			// this.$refs.receiveRef[index].refreshData(this.receive[index])
			console.log(this.receive)
        },

        /**
         * 打开地址解析说明
         */
        openExplain: function () {
            this.setData({
                explainVisible: true
            });
        },

        /**
         * 关闭地址解析说明
         */
        closeExplain: function () {
            this.setData({
                explainVisible: false
            });
        },

        /**
         * 下单成功后。“直接打印”后续处理
         */
        submitPrint: async function () {
            const orderIds = this.submitResult.map((item) => {
                return item.orderId;
            });
			const privacyList = this.privateList.filter(item => { return item.checked }).map(item => item.value)
            const eface = this.efaceList[this.selectEface]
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
			const serviceInfos = this.efaceList[this.selectEface].segmentInfo ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || [] : []
			serviceInfos.forEach(item => {
					if(item.isSelected) {
						appreciationList.push({
							serviceCode: item.serviceCode,
							serviceName: item.serviceName,
							serviceType: item.serviceType,
							apperciationParmValue: null,
							apperciationParmType: null,
						})
					}
				})
			console.log(appreciationList)
			// const appreciationList = this.efaceList[this.selectEface].segmentInfo.serviceInfos.filter(item => { return item.isSelected })
   //          // const printTemplate = await userSettingTemplage.getTemplate();
            // const that = this;
            // console.log('printTemplate: --- ', printTemplate); // 如果接口加载失败并且用户没有选择电子面单的情况下，电子面单类型是未知的
            // // ‘electronicType’是后端是新增的字段，如果是之前没有设置过，则服务端默认返回-1

            // const electronicType = this.faceAccount ? this.faceAccount.electronicType : -1; // 如果是星联面单模版并且电子面单账号是非普通电子面单，则提示用户

            // if (((printTemplate && printTemplate.templateName) || '').indexOf('星联') > 0 && electronicType === 0) {
            //     uni.showToast({
            //         title: '非普通电子面单无法使用星联模板，请更换打印模板',
            //         icon: 'none',
            //         duration: 4000
            //     });
            //     return;
            // }
			console.log('app.globalData:', app.globalData)
			let supportFlag = false
			let name = app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel
			if (app.globalData.store.getters.userLastPrinter.flag === 0) {
				app.globalData.supportPrinters.forEach(function (e) {
					console.log('printName:', name)
					console.log('e:', e)
					console.log('name.indexOf(printName):', name.indexOf(e))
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
			}
            let param = {
                orderIds: JSON.stringify(orderIds),
                expressNo: eface.expressCode || eface.expressNo || 'ZTO',
				sheetMode: app.globalData.store.getters.printTemplate ? app.globalData.store.getters.printTemplate.sheetMode : 'PRINT_SHEET',
				privacyList: JSON.stringify(privacyList),
				appreciationParmInfos: JSON.stringify(appreciationList),
				tbSheetInfo: JSON.stringify(tbSheetInfo),
				staffCode: eface.type === "xie" ? eface.staffCode : '',
				offLineSheetId: eface.type === "pu" ? eface.companyId : eface.type === "cainiao" ? eface.id :'',
				eOrderType: (eface.type === "pu") ? 1 : eface.type === "cainiao" ? 2 : (eface.type === "xie") ? 4 : '',
                deviceId: app.globalData.store.getters.userLastPrinter.flag == 0 ? null : app.globalData.store.getters.userLastPrinter.deviceId,
                pFlag: app.globalData.store.getters.userLastPrinter.flag,
                qrcodeId: app.globalData.store.getters.userLastPrinter.flag == 2 ? app.globalData.store.getters.userLastPrinter.qrcodeId : '',
                userNickName: app.globalData.store.getters.userName,
                printerName: app.globalData.store.getters.userLastPrinter.name || app.globalData.store.getters.userLastPrinter.deviceLabel || null,
                shareId: (eface.shareFrom) ? eface.type === "pu" ? eface.electronicId : eface.id : null,
				version: '4',
				shareSheetType: eface.shareFrom || '',
				takeSiteName: eface.siteName || '',
				takeSiteCode: eface.siteCode || '',
				payType: (eface.expressNo === 'SF' || eface.expressNo === 'EMS' || eface.expressNo === 'ZJS') ? eface.selectType ? 3 : 1 : 3
            }; // flag为‘0’标识蓝牙打印机，否则为云打印
            // 如果是云打印，把数据提交给后端，后端返回结果，整个打印流程就结束了
            // 如果是蓝牙打印，前端把打印数据发送给服务端，服务端生成相应的CPCL指令，前端根据指令调用打印机打印
            const res = app.globalData.store.getters.userLastPrinter.flag == 0 ? await printOrders(param) : await doPrint(param);
			console.log('打印返回:', res)
            try {
				this.nowPrintShow = false
                if (res.status) {
                    const printResult = res.result; // 云打印结果处理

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
                                    // 跳转到“实名认证”页面
                                    uni.navigateTo({
                                        url: '/pages/realName/realName?from=newOrder&realList=' + JSON.stringify(encodeURIComponent(realName))
                                    });
                                } else if (res.cancel) {
                                    // 跳转到“待打印”页面
                                    uni.switchTab({
                                        url: '/pages/printing/printing'
                                    });
                                }
                            }
                        });
                        uni.hideLoading();
                        return;
                    } // 蓝牙打印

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
                                // if (title === '到付' || title === '代收' || title === '保价') {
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
									recMan:  rec.name || '',
									recPhone: contents[0].data.recipient ? rec.mobile == null ? rec.phone.replace(/♥/g, '*') : rec.mobile.replace(/♥/g, '*') : null,
									recAddress: rec.address.province + rec.address.city + rec.address.district + rec.address.detail,
									sendMan: sender.name || '',
									sendPhone: contents[0].data.sender ? sender.mobile == null ? sender.phone : sender.mobile : '',
									sendAddress: sender.address.province + sender.address.city + sender.address.district + sender.address.detail,
									printTime: utils.formatDate(current, '-', 'time'),
									weight: contents[0].data.order && contents[0].data.order.weight ? contents[0].data.order.weight / 1000 : '',
									collectionMoney: contents[0].data.order ? contents[0].data.order.collectionMoney : '',
									freightMoney: contents[0].data.order ? contents[0].data.order.freightMoney : '',
									topayMoney: contents[0].data.order ? contents[0].data.order.topayMoney : ''
         //                            cpcl: thisPrintParam.printCPCL || null,
         //                            billCode: contents[0].data.waybillCode,
         //                            orderType: JSON.stringify(titleArr),
         //                            showBillCode: contents[0].data.showBillCode,
         //                            goods: contents[1].data.order ? contents[1].data.order.goodsTitleAndNum : null,
         //                            sellerRemark: contents[1].data.order && contents[1].data.order.sellerRemark ? contents[1].data.order.sellerRemark : '',
         //                            tid: contents[1].data.order ? contents[1].data.order.tid : null,
         //                            bigPen: contents[0].data.routingInfo.routeCode,
         //                            packgeName: contents[0].data.routingInfo.consolidation.name || '',
         //                            printDate: utils.formatDate(current, '-', 'date'),
         //                            recMan: rec.name,
         //                            recPhone: rec.mobile == null ? rec.phone.replace(/♥/g, '*') : rec.mobile.replace(/♥/g, '*'),
         //                            recAddress: rec.address.province + rec.address.city + rec.address.district + rec.address.detail,
         //                            sendMan: sender.name,
         //                            sendPhone: sender.mobile == null ? sender.phone : sender.mobile,
         //                            sendAddress: sender.address.province + sender.address.city + sender.address.district + sender.address.detail,
         //                            printTime: utils.formatDate(current, '-', 'time'),
         //                            weight: contents[0].data.order && contents[0].data.order.weight ? contents[0].data.order.weight / 1000 : '',
         //                            collectionMoney: contents[0].data.order ? contents[0].data.order.collectionMoney : '',
									// freightMoney: contents[0].data.order ? contents[0].data.order.freightMoney : '',
									// topayMoney: contents[0].data.order ? contents[0].data.order.topayMoney : ''
                                };
								console.log('发送给打印机的参数：', order)
								let time = 0
								if (app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime) {
									time = app.globalData.store.getters.grayMap.bluePrintFrontFrequenceTime
								}
								console.log('打印间隔：', time)
								if (isIOS) {
								    const ble = new BleUtil();
								
								    try {
										if (time) {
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
										if (time) {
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
                                // if (isIOS) {
                                //     try {
                                //         await bleUtil.print(order, isIOS);
                                //         printSuccess++;
                                //     } catch (e) {
                                //         console.warn(e);
                                //     }
                                // } else {
                                //     andriodList.push(order);
                                // }
                            }
                        }
                    } //打印安卓订单

                    // if (!isIOS && andriodList.length > 0) {
                    //     printSuccess = andriodList.length;
                    //     bleUtil.print(andriodList, isIOS);
                    // }

                    let msg = '打印失败';
                    var errList = printResult.errorList;
                    const errorCount = errList.length;
                    let errMsg = ''; //判断是否连接云打印

                    if (printResult.successOrdersNum > 0 && app.globalData.store.getters.userLastPrinter.flag == 0) {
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
                                    confirmText: '查看订单',
                                    cancelColor: '#333333',
                                    confirmColor: '#3B95FA',
                                    success: function (res) {
                                        uni.hideLoading();

                                        if (res.confirm) {
                                            uni.switchTab({
                                                url: '/pages/printing/printing'
                                            });
                                        } else if (res.cancel) {
                                            uni.navigateTo({
                                                url: '/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder'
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
                                success: (res) => {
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
                        uni.hideLoading();
                        uni.navigateTo({
                            url: '/pages/orderRecord/index?orderIds=' + JSON.stringify(orderIds)
                        });
                    } //判断打印机长连接设置是否开启，如果未开启状态 打印完成断开蓝牙连接

                    if (!app.globalData.store.getters.keepAlived) {
                        setTimeout(() => {
                            console.log('断开打印机。。。。。。');
                            bleUtil.closeBL();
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
                    uni.hideLoading();
                    uni.showModal({
                        title: '温馨提示',
                        content: `您的实名信息已失效，请重新
填写实名信息`,
                        cancelText: '取消',
                        confirmText: '去实名',
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: function (res) {
                            if (res.confirm) {
                                app.globalData.putPreloadData(
                                    'apply',
                                    Promise.all([
                                        getStaffInfoByCode({
                                            request: JSON.stringify({
                                                staffCode: this.faceAccount.sheetAccount
                                            })
                                        }),
                                        getCustomerUserInfo()
                                    ])
                                );
                                app.globalData.query = {};
                                uni.navigateTo({
                                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${this.faceAccount.sheetAccount}&from=realName`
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

            uni.hideLoading();
        },

        /**
         * 提交给快递员打印
         */
        submitToCourier: function () {
            // 参数拼接（包含快递员信息、订单信息）
            let arr = [];
			console.log(this.courierList[this.selectCourier])
			// const appreciationList = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(item => { return item.isSelected })
            let appreciationList = []
			// const selectedService = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(i => { return i.isSelected }).map(j => j.serviceType)
			const serviceInfos = this.courierList[this.selectCourier].segmentInfo ? this.courierList[this.selectCourier].segmentInfo.serviceInfos || [] : []
            serviceInfos.forEach(item => {
            		if(item.isSelected) {
            			appreciationList.push({
            				serviceCode: item.serviceCode,
            				serviceName: item.serviceName,
            				serviceType: item.serviceType,
            				apperciationParmValue: null,
            				apperciationParmType: null,
            			})
            		}
            	})
            console.log(appreciationList)
			this.submitResult.map((item) => {
                arr.push({
                    // 订单code
                    orderNumber: item.orderCode,
                    // 快递员信息
                    payType: this.courierList[this.selectCourier].payType ? this.courierList[this.selectCourier].payType.toString() : '3',
                    empCode: this.courierList[this.selectCourier].staffCode,
                    staffName: this.courierList[this.selectCourier].staffName,
					appreciationParmInfos: appreciationList,
                    // 运单状态
                    status: '0'
                });
            }); // 生成掌中通运单

            zztOrderNumberBat({
                orders: JSON.stringify({
                    orderNumbersVO: arr
                }),
				version: '3'
            }).then((res) => {
				this.courierShow = false
                if (res.status) {
                    let errMessage = '订单提交成功' + res.result.successCount + '条，失败' + res.result.failCount + '条';
                    let params = {
                        title: '提示',
                        content: errMessage,
                        cancelText: '继续寄件',
                        confirmText: '查看订单',
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA',
                        success: (res) => {
                            if (res.confirm) {
                                uni.switchTab({
                                    url: '/pages/printing/printing'
                                });
                            } else if (res.cancel) {
                                this.setData({
                                    canSubmit: false
                                });
                            }
                        }
                    };

                    if (Number(res.result.successCount) === 0) {
                        if (res.result.failList[0].message.indexOf('面单余额已用完') === -1) {
                            errMessage += '\n原因:' + res.result.failList[0].message;
                        } else {
                            errMessage = res.result.failList[0].message;
                            params.cancelText = '拨打电话';
                            params.cancelColor = '#333333';
                            params.confirmText = '查看订单';
                            params.confirmColor = '#3B95FA';
                            params.showCancel = true;

                            params.success = (modalRes) => {
                                if (modalRes.confirm) {
                                    uni.switchTab({
                                        url: '/pages/printing/printing'
                                    });
                                } else if (modalRes.cancel) {
                                    uni.makePhoneCall({
                                        phoneNumber: res.result.failList[0].staffMobile
                                    });
                                }
                            };
                        }

                        params.content = errMessage;
                        uni.showModal(params);
                    } else {
						uni.hideLoading()
                        //提交成功落地页
                        uni.navigateTo({
                            url: `/pages/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=${res.result.successCount}&failNum=${res.result.failCount}`
                        });
                    }
					uni.hideLoading()
                } else {
					uni.hideLoading()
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
                                    // 跳转到“申请协议关系”页面
                                    app.globalData.putPreloadData(
                                        'apply',
                                        Promise.all([
                                            getStaffInfoByCode({
                                                request: JSON.stringify({
                                                    staffCode: arr[0].empCode
                                                })
                                            }),
                                            getCustomerUserInfo()
                                        ])
                                    );
                                    app.globalData.query = {};
                                    uni.navigateTo({
                                        url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${arr[0].empCode}&from=realName`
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
                        confirmColor: '#3B95FA'
                    });
                }
            })
        },
		saveOrder: async function () {
			let senderInfo = {
			    sendMan: this.send.name,
			    sendMobile: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.send.phone) : this.send.phone,
			    sendProvince: this.send.province,
			    sendCity: this.send.city,
			    sendCounty: this.send.district,
			    sendAddress: this.send.address
			}; // 收件信息列表
			
			let recInfoList = this.receive.map((item) => {
			    return {
			        recMan: item.name,
			        recMobile: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone,
			        recProvince: item.province,
			        recCity: item.city,
			        recCounty: item.district,
			        recAddress: item.address,
			        goodsType: item.goodsType,
			        packageTotal: item.packageCount,
			        sellerMessage: item.remark,
			        weight: item.weight,
			        collectionMoney: item.daishouMoney ? parseFloat(item.daishouMoney) : null,
					freightMoney: item.baojiaMoney ? parseFloat(item.baojiaMoney) : null,
					topayMoney: item.daofuMoney ? parseFloat(item.daofuMoney) : null
			    };
			}); // 发起新增订单请求
			const res = await addOrderMiniNew({
			    senderInfo: JSON.stringify(senderInfo),
			    recInfoList: JSON.stringify(recInfoList)
			}); // 标识已经收、寄件信息已经下过单了
			
			this.setData({
			    orderDataIsUse: true
			});
			
			if (res.status) {
			    uni.setStorageSync('newOrder', 'true'); // 订单列表(订单id、code)
			
			    const orderList = res.result; // 存储订单信息列表
			
			    uni.setStorageSync('printOrderList', JSON.stringify(orderList));
			    uni.hideLoading();
				uni.setStorageSync('newOrderRecieve', [
			                {
			                    goodsType: '生活用品',
			                    packageCount: 1,
			                    weight: 1,
			                    remark: ''
			                }
			            ])
			    this.setData(
			        {
			            submitResult: [],
			            canSubmit: false,
			            receive: [
			                {
			                    goodsType: '生活用品',
			                    packageCount: 1,
			                    weight: 1,
			                    remark: ''
			                }
			            ]
			        },
			        () => {
			            uni.showModal({
			                title: '',
			                content: res.message,
			                cancelText: '立即查看',
			                confirmText: '继续下单',
			                cancelColor: '#333333',
			                confirmColor: '#3B95FA',
			                success: (res) => {
			                    if (res.confirm) {
			                        //
			                    } else if (res.cancel) {
			                        uni.switchTab({
			                            url: '/pages/printing/printing'
			                        });
			                    }
			                }
			            });
			        }
			    );
			} else {
			    uni.showToast({
			        title: res.message,
			        icon: 'none',
			        mask: true
			    });
			}
		},
        /**
         * 提交订单
         * @param 触发改事件的信息对象
         */
        submitOrder: async function (e) {
            if (!this.handleUserAuth()) {
                return;
            }

            // uni.showLoading({
            //     title: '处理中',
            //     mask: true
            // });
			// 底部固定栏右边按钮文本，也是触发该事件的按钮文本

            const title = this.hobbyText;

            if (title === '直接打印') {
				if (!this.efaceList || this.efaceList.length === 0) {
					uni.showModal({
						title: '提示',
						content: '您还没有可以使用的中通快递电子面单账号，请先设置电子面单账号',
						confirmText: '新增网点',
						cancelText: '添快递员',
						cancelColor: '#333333',
						confirmColor: '#3B95FA',
					
						success(res) {
							if (res.confirm) {
								uni.navigateTo({
									url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
								});
							} else if (res.cancel) {
								uni.navigateTo({
									url: `/pagesPackage/staffList/staffList`
								});
							}
						}
					});
				} else {
					this.efaceShow = true
				}
				
            }
			if (title === '提交给快递员打印') {
				uni.showLoading({
					title: '加载中',
					mask: true
				})
				this.courierList = []
				getUserElectrialInfoMini({
					callChannel: 'miniApp'
				}).then((res) => {
						uni.hideLoading();
				        if (res.status) {
							this.courierList = [...res.result.customerProtocolInfos.filter(i => { return !i.shareFrom })]
							if (this.courierList.length === 0) {
								uni.showModal({
									title: '提示',
									content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
									confirmText: '操作指南',
									cancelColor: '#333333',
									confirmColor: '#3B95FA',
								
									success(res) {
										if (res.confirm) {
											uni.navigateTo({
												url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
											});
										} else if (res.cancel) {
										}
									}
								});
								return false;
							} else {
								this.courierShow = true
							}
				        } else {
				            uni.showToast({
				                title: res.message,
				                icon: 'none',
				                mask: true
				            });
				        }
				    })
				    .catch((err) => {
						uni.hideLoading();
				        console.warn('查询协议快递员列表出错', err);
				    });
				// if (this.courierList.length === 0) {
				// 	uni.showModal({
				// 		title: '提示',
				// 		content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
				// 		confirmText: '操作指南',
				// 		cancelColor: '#333333',
				// 		confirmColor: '#3B95FA',
					
				// 		success(res) {
				// 			if (res.confirm) {
				// 				uni.navigateTo({
				// 					url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
				// 				});
				// 			} else if (res.cancel) {
				// 			}
				// 		}
				// 	});
				// 	return false;
				// } else {
				// 	this.courierShow = true
				// }
			    
			}
            if (title === '提交给供货商') {
                uni.hideLoading();
                this.setData({
                    supplierVisible: true
                });
                return;
            }

            // this.submitOrderRequest();
        },

        /**
         * 微信用户信息授权回调
         */
        getUserInfo: function (e) {
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                this.closeAuthPopup();
                console.log('用户拒绝授权');
                return;
            }

            login().then(() => {
                wxGetUserInfo().then(() => {
                    this.onShowClone3389({});
                });
                this.closeAuthPopup();
                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
        },

        /**
         * 连接打印机
         */
        linkPrinter: async function (printer) {
            uni.showLoading({
                title: '正在连接打印机',
                mask: true
            });

            if (!printer.flag || printer.flag == 0) {
                // 生成连接蓝牙需要的参数
                printer['characteristic'] = {
                    indicate: null,
                    notify: null,
                    read: null,
                    write: null
                };
                printer['serviceId'] = null;
                printer['name'] = printer.name || printer.deviceLabel; // 连接蓝牙

                await bleUtil.closeBL();
                await bleUtil
                    .createBLEConnection(printer)
                    .then((res) => {
                        this.saveDeviceDeploy(printer); // 监听蓝牙连接状态

                        uni.onBLEConnectionStateChange((res) => {
                            console.log('蓝牙连接状态变化', res);

                            if (!res.connected) {
                                app.globalData.store.dispatch('setState', {
                                    connectedPrinter: null
                                });
                            }
                        });
                    })
                    .catch((err) => {
                        uni.showModal({
                            showCancel: false,
                            title: '连接失败',
                            content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA'
                        });
                        console.warn('连接蓝牙失败');
                    });
            } else {
                if (app.globalData.store.getters.connectedPrinter && (app.globalData.store.getters.connectedPrinter.flag == 0 || !app.globalData.store.getters.connectedPrinter.flag)) {
                    await bleUtil.closeBL();
                }

                app.globalData.store.dispatch('setState', {
                    userLastPrinter: printer,
                    connectedPrinter: printer
                });
                uni.setStorageSync('userLastPrinter', printer);
            }

            uni.hideLoading();
        },

        // 保存打印机信息
        saveDeviceDeploy(printer) {
            const params = {
                deviceId: printer.deviceId,
                deviceLabel: printer.deviceLabel || printer.name,
                pFlag: 0
            };
            cloudPrintScan(params)
                .then((res) => {})
                .catch((e) => {});
        },

        // 关闭授权弹窗
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        //
        onClosePrinterList: function () {
            this.setData({
                printerListVisible: false
            });
        },

        /**
         * 连接蓝牙设备
         */
        onLinkPrinter: async function (e) {
            this.onClosePrinterList();

            try {
                let res = await bleUtil.checkBluetoothAdapterAvailable();

                if (res.available) {
                    await this.linkPrinter(e.detail);

                    if (!app.globalData.store.getters.connectedPrinter) {
                        uni.showModal({
                            title: '连接失败',
                            content: '请检查打印设备是否开启或是否在通信范围内或是否有可用的服务',
                            cancelText: '换打印机',
                            confirmText: '知道了',
                            cancelColor: '#333333',
                            confirmColor: '#3B95FA',
                            success: (res) => {
                                if (res.confirm) {
                                    //
                                } else if (res.cancel) {
                                    uni.navigateTo({
                                        url: '/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder'
                                    });
                                }
                            }
                        });
                        return;
                    } //连接后打印

                    this.submitOrderRequest();
                } else {
                    uni.showModal({
                        showCancel: false,
                        title: '提示',
                        content: '手机蓝牙未开启,请前往开启',
                        confirmColor: '#3B95FA'
                    });
                }
            } catch (err) {
                uni.showModal({
                    showCancel: false,
                    title: '提示',
                    content: '手机蓝牙未开启,请前往开启',
                    confirmColor: '#3B95FA'
                });
            }
        },

        /**
         * 发起下单请求
         */
        submitOrderRequest: async function (type) {
			if (this.noClick) {
				this.noClick = false
				setTimeout(() => {
					this.noClick = true
				}, 2000)
			} else {
				return false
			}
            if (type === 'supplier' && !this.supplierItem) {
                uni.showToast({
                    title: '请选择供货商',
                    icon: 'none',
                    mask: true
                });
                return;
            }
			if (type === 'courier' && (this.selectCourier === null || this.selectCourier === '')) {
			    uni.showToast({
			        title: '请选择业务员',
			        icon: 'none',
			        mask: true
			    });
			    return;
			}
			if (type === 'print') {
				if (!app.globalData.store.getters.connectedPrinter) {
				    //未连接 --> 自动连接 --> 打印
				    try {
				        // 判断蓝牙是否可用
				        let res = await bleUtil.checkBluetoothAdapterAvailable();
				
				        if (res.available) {
				            if (app.globalData.store.getters.userLastPrinter) {
				                //连接过自动连接
				                await this.linkPrinter(app.globalData.store.getters.userLastPrinter);
				
				                if (!app.globalData.store.getters.connectedPrinter) {
				                    return;
				                }
				
				                f;//连接后打印
				            } else {
				                //未连接过跳列表
				                uni.hideLoading(); //搜索打印机
								uni.showToast({
								    title: '请选择打印机',
								    icon: 'none',
								    mask: true
								});
								return;
				                // this.setData({
				                //     printerListVisible: true
				                // });
				            }
				        } else {
				            uni.hideLoading();
				            uni.showModal({
				                showCancel: false,
				                title: '提示',
				                content: '手机蓝牙未开启,请前往开启',
				                confirmColor: '#3B95FA'
				            });
							return;
				        }
				    } catch (err) {
				        uni.hideLoading();
				        uni.showModal({
				            showCancel: false,
				            title: '提示',
				            content: '手机蓝牙未开启,请前往开启',
				            confirmColor: '#3B95FA'
				        });
						return;
				    }
				}
			   
			}
			uni.showLoading();
			// 生成下单参数

            let senderInfo = {
                sendMan: this.send.name,
                sendMobile: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(this.send.phone) : this.send.phone,
                sendProvince: this.send.province,
                sendCity: this.send.city,
                sendCounty: this.send.district,
                sendAddress: this.send.address
            }; // 收件信息列表

            let recInfoList = this.receive.map((item) => {
                return {
                    recMan: item.name,
                    recMobile: app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.grayForPhoneSplit ? changeTel(item.phone) : item.phone,
                    recProvince: item.province,
                    recCity: item.city,
                    recCounty: item.district,
                    recAddress: item.address,
                    goodsType: item.goodsType,
                    packageTotal: item.packageCount,
                    sellerMessage: item.remark,
                    weight: item.weight,
			        collectionMoney: item.daishouMoney ? parseFloat(item.daishouMoney) : null,
					freightMoney: item.baojiaMoney ? parseFloat(item.baojiaMoney) : null,
					topayMoney: item.daofuMoney ? parseFloat(item.daofuMoney) : null
                };
            }); // 发起新增订单请求

            const res = await addOrderMiniNew({
                senderInfo: JSON.stringify(senderInfo),
                recInfoList: JSON.stringify(recInfoList)
            }); // 标识已经收、寄件信息已经下过单了

            this.setData({
                orderDataIsUse: true
            });

            if (res.status) {
                uni.setStorageSync('newOrder', 'true'); // 订单列表(订单id、code)

                const orderList = res.result; // 存储订单信息列表

                uni.setStorageSync('printOrderList', JSON.stringify(orderList));
                // uni.hideLoading();
				uni.setStorageSync('newOrderRecieve', [
                            {
                                goodsType: '生活用品',
                                packageCount: 1,
                                weight: 1,
                                remark: ''
                            }
                        ])
                this.setData(
                    {
                        submitResult: orderList,
                        canSubmit: false,
                        receive: [
                            {
                                goodsType: '生活用品',
                                packageCount: 1,
                                weight: 1,
                                remark: ''
                            }
                        ]
                    },
                    async () => {
                        if (type === 'courier') {
                            this.submitToCourier();
                        } else if (type === 'print') {
							this.submitPrint();
                        } else if (type === 'supplier') {
                            this.submitSupplierConfig();
                        }
                    }
                );
            } else {
                uni.showToast({
                    title: res.message,
                    icon: 'none',
                    mask: true
                });
            }
        },

        /**
         * 获取订单信息
         */
        getOrderInfo: async function (id, shopId) {
            try {
                const res = await selectOrderInfoV2({
                    id: id,
                    shopId: shopId
                });
                if (res.status) {
                    let orderInfo = res.result.orderInfo;
                    orderInfo.shopName = res.result.shopName;
                    const sendAddress = {
                        name: orderInfo.sendMan,
                        phone: orderInfo.sendPhone || orderInfo.sendMobile,
                        province: orderInfo.sendProvince,
                        city: orderInfo.sendCity,
                        district: orderInfo.sendCounty,
                        address: orderInfo.sendAddress,
                        isDefault: false
                    };
                    const recAddress = {
                        name: orderInfo.recMan,
                        phone: orderInfo.recPhone || orderInfo.recMobile,
                        province: orderInfo.recProvince,
                        city: orderInfo.recCity,
                        district: orderInfo.recCounty,
                        address: orderInfo.recAddress,
                        goodsType: res.result.goodsInfo[0].title,
                        packageCount: res.result.goodsInfo[0].num,
                        remark: orderInfo.sellerMessage || '',
                        weight: orderInfo.weight ? orderInfo.weight / 1000 : 1,
						daishouMoney: orderInfo.collectionMoney || '',
						baojiaMoney: orderInfo.freightMoney || '',
						daofuMoney: orderInfo.topayMoney || ''
                        // cod: orderInfo.collectionMoney || null
                    };
                    this.setData(
                        {
                            send: sendAddress,
                            receive: [recAddress]
                        },
                        () => {
                            this.setData({
                                canSubmit: this.validateOrderInfo()
                            });
                        }
                    );
                }
            } catch (err) {
                console.warn('订单详情', err);
            }
        },

        /**
         * 获取默认寄件人地址
         */
        getDefaultSendAddress: async function () {
            const res = await getDefaultSendAddress({});

            if (res.status) {
                this.setData({
                    send: {
                        id: res.result.id,
                        name: res.result.senderName,
                        phone: res.result.senderPhone || res.result.senderMobilePhone,
                        province: res.result.senderProvince,
                        city: res.result.senderCity,
                        district: res.result.senderCountry,
                        address: res.result.senderAddr,
                        isDefault: res.result.isDefault === '1'
                    }
                });
            }
        },

        /**
         * 跳转到编辑收件人信息页面
         */
        toEditReceiveInfo: function (e) {
            const index = e.index;
            uni.navigateTo({
                url: `/pagesPackage/newAddress/newAddress?mode=2&index=${index}&address=${encodeURIComponent(JSON.stringify(this.receive[index]))}`
            });
        },

        /**
         * 跳转到添加收件人页面
         */
        toAddReceiveInfo: function (e) {
            uni.navigateTo({
                url: '/pagesPackage/newAddress/newAddress?mode=3'
            });
        },

        /**
         * 跳转到地址解析页面
         */
        toAddressAnalysis: function () {
            uni.navigateTo({
                url: '/pages/addressAnalysis/addressAnalysis'
            });
        },

        handleUserAuth: function () {
            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        wxLogin()
                            .then((res) => miniappLogin(res))
                            .then((res) => {
                                if (!res) {
                                    uni.showModal({
                                        title: '温馨提示',
                                        content: '登录后才可进行更多操作，请登录',
                                        cancelText: '暂不登录',
                                        confirmText: '立即登录',
                                        cancelColor: '#333333',
                                        confirmColor: '#3B95FA',
                                        success: function (res) {
                                            uni.hideLoading();

                                            if (res.confirm) {
                                                uni.navigateTo({
                                                    url: '/pages/authorization/authorization'
                                                });
                                            } else if (res.cancel) {
                                                //
                                            }
                                        }
                                    });
                                    return false;
                                }

                                return true;
                            });
                    }
                });
                return false;
            }

            return true;
        },

        /**
         * 跳转到收件人地址簿页面
         */
        toReceiveAddressBook: function () {
            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: '/pagesPackage/receiveAddressBook/receiveAddressBook?mode=1'
            });
        },

        /**
         * 校验订单信息是否完整
         */
        validateOrderInfo: function () {
            // 校验寄件人信息
            const send = this.send;

            if (isBlank(send.name) || isBlank(send.phone) || isBlank(send.province) || isBlank(send.city) || isBlank(send.district) || isBlank(send.address)) {
                return false;
            } // 校验收件人信息

            const receive = this.receive;

            for (let i = 0; i < receive.length; i++) {
                if (
                    isBlank(receive[i].name) ||
                    isBlank(receive[i].phone) ||
                    isBlank(receive[i].province) ||
                    isBlank(receive[i].city) ||
                    isBlank(receive[i].district) ||
                    isBlank(receive[i].address) ||
                    isBlank(receive[i].goodsType)
                ) {
                    return false;
                }
            }

            return true;
        },

        touchmove: function () {
            return;
        },

        catchtouchmove() {
            console.log('占位：函数 catchtouchmove 未声明');
        }
    }
};
</script>
<style lang="scss" scoped>
	.scroll-class {
		height: 700rpx;
	}
	@media only screen and (min-width: 700px) {
		.scroll-class {
			height: 400px;
		}
	}
	@media only screen and (min-width: 700px) {
		.scroll-class {
			height: 550px;
		}
	}
.trangle{
	width: 0px;
	height: 0px;
    border-bottom: 24rpx solid #F7FBFF;
    border-left: 22rpx solid transparent;
    border-right: 22rpx solid transparent;
    position: absolute;
    bottom: 0;
    left: 56rpx;
}
	.eface-tips {
		.title {
			padding: 37rpx;
			text-align: center;
			position: relative;
			font-size: 32rpx;
			font-weight: 500;
			color: #333333;
			.close {
				position: absolute;
				top: 37rpx;
				left: 37rpx;
			}
		}
		.eface-content {
			padding: 30rpx;
			height: 800rpx;
			overflow-y: auto;
			.eface-scroll {
				height: 800rpx;
			}
			.eface-content-text {
				font-size: 28rpx;
				font-weight: 400;
				color: #333333;
				padding-bottom: 20rpx;
			}
		}
	}
	.submit-bar-btn {
		display: flex;
		align-items: center;
	}
	.back-image {
		position: absolute;
		top: -160rpx;
		left: 0;
		width: 100%;
		z-index: 1;
		.header-image {
			width: 100%;
			display: block;
		}
	}
	.add-receive-list {
		margin: 20rpx;
		background-color: #FFFFFF;
		border-radius: 16rpx;
		display: flex;
		align-items: center;
		.add-receive-single {
			width: 353rpx;
			margin: 30rpx 0;
			display: flex;
			align-items: center;
			justify-content: center;
			border-right: 2rpx solid #E6E6E6;
			.add-receive-single-image {
				width: 34rpx;
				height: 34rpx;
			}
			.add-receive-single-text {
				padding-left: 12rpx;
				font-size: 28rpx;
				font-weight: 500;
				color: #999999;
			}
		}
		.add-receive-mul {
			width: 355rpx;
			margin: 30rpx 0;
			display: flex;
			align-items: center;
			justify-content: center;
			.add-receive-mul-image {
				width: 34rpx;
				height: 34rpx;
			}
			.add-receive-mul-text {
				padding-left: 12rpx;
				font-size: 28rpx;
				font-weight: 500;
				color: #3B95FA;
			}
		}
	}
.wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
	position: relative;
	z-index: 10;
}

.popup {
    background: rgba(0, 0, 0, 0) !important;
}

.authPrinterTotol {
    width: 100%;
    /* margin: 0 auto 10px; */
    background-color: #fff;
    position: relative;
    padding-top: 80rpx;
    text-align: center;
    overflow: hidden;
}

.closePopup {
    position: absolute;
    right: 20rpx;
    top: 20rpx;
    font-size: 60rpx;
    padding: 0 25rpx;
    color: #ccc;
}

.authText {
    font-size: 36rpx;
    color: #333333;
    margin: 30rpx 0;
}

.authWxLogin {
    width: 630rpx;
    height: 88rpx;
    line-height: 88rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 32rpx;
    background: #00bd64;
    color: #fff;
    margin: 50rpx auto 80rpx;
}

.wxIco {
    width: 45rpx;
    height: 45rpx;
    margin-right: 20rpx;
}

.send {
    margin: 20rpx 0;
}

.receive {
    margin: 6rpx 0;
}

.receive-bar {
    width: 710rpx;
    height: 88rpx;
    background: #fff;
    border-radius: 10rpx;
    margin: 6rpx auto;
    display: flex;
    align-items: center;
    box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1);
}

.receive-logo {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    background: #ff8a00;
    margin: 0 30rpx;
    color: #fff;
    font-size: 22rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.count-tip {
    color: #333;
    font-size: 28rpx;
    line-height: 32rpx;
    flex-grow: 1;
}

.vertical-line-short {
    width: 1px;
    height: 60rpx;
    background: #d9d9d9;
}

.horizontal-line {
    width: 650rpx;
    height: 1px;
    background: #d9d9d9;
}

.address-book {
    width: 130rpx;
    color: #3b95fa;
    font-size: 24rpx;
    line-height: 32rpx;
    display: flex;
    justify-content: center;
}

.add-receive {
    width: 240rpx;
    height: 60rpx;
    border-radius: 10rpx;
    color: #3b95fa;
    border: 1px solid #3b95fa;
    margin: 20rpx 255rpx 31rpx 255rpx;
    font-size: 26rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.intelligent-fill {
    background: #fff;
    width: 710rpx;
    /* height: 227rpx; */
    margin: 0 20rpx;
    border-radius: 10rpx;
    /* box-shadow: 0 2rpx 10px rgba(0, 0, 0, 0.1); */
    border: 1rpx solid rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
}

.intelligent-fill-top-space {
    margin-top: 50rpx;
}

.intelligent-fill .title {
    font-size: 26rpx;
    line-height: 32rpx;
    color: #666;
    margin: 27rpx 29rpx 26rpx;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.intelligent-fill .title text {
    color: #999;
    font-size: 22rpx;
}

.intelligent-fill .address {
    width: 628rpx;
    height: 68rpx;
    margin-left: 30rpx;
    margin-top: 31rpx;
    font-size: 28rpx;
    line-height: 40rpx;
    color: #ccc;
    text-align: justify;
}

.intelligent-fill-explain {
    font-size: 24rpx;
    color: #999999;
    margin-top: 30rpx;
    margin-bottom: 300rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.submit-bar {
    width: 690rpx;
    height: 100rpx;
    background: #fff;
    position: fixed;
    left: 0;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 0 8rpx 0 #e6e6e6;
    padding: 10rpx 30rpx 30rpx 30rpx;
    z-index: 2;
}

.submit-bar-config {
    font-size: 28rpx;
    color: #333333;
    display: flex;
    align-items: center;
}

.submit-bar-config image {
    width: 66rpx;
    height: 66rpx;
}
.hobby-btn {
	min-width: 210rpx;
	height: 80rpx;
	background: #FFFFFF;
	border-radius: 10rpx;
	border: 2rpx solid #3B95FA;
	color: #3B95FA;
	font-size: 34rpx;
	line-height: 36rpx;
	display: flex;
	justify-content: center;
	align-items: center;
	margin-right: 20rpx;
	padding: 0 20rpx;
	&.disable {
		opacity: .5;
		background-color: #ffffff !important;
	}
}
.submit-bar .submit-btn,
.printConfig .submit-btn {
    min-width: 210rpx;
    height: 80rpx;
    background: #3b95fa;
    border-radius: 10rpx;
    color: #fff;
    font-size: 34rpx;
    line-height: 36rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.submit-bar .disable {
    background: #ccc;
}

.popup {
    background: rgba(0, 0, 0, 0) !important;
}
.print-setting {
	background-color: #F3F3F3;
	.PrinterTotol {
	    width: 100%;
	    background-color: #fff;
		.cancel {
			padding: 30rpx 0 50rpx;
		}
		&.close-btn {
			margin-top: 20rpx;
		}
	}
	
	.PrinterTotol > text {
	    display: block;
	    border-bottom: 1rpx solid #d9d9d9;
	    padding: 30rpx 0;
	    text-align: center;
	    font-size: 30rpx;
	}
	
	.PrinterTotol > text:active {
	    opacity: 0.7;
	}
	
	.PrinterTotol > text:last-child {
	    border-bottom: 0px;
	}
	
}

.explain-popup-root {
    border-radius: 10rpx;
}

.explain-popup {
    width: 540rpx;
    height: 707.8rpx;
    display: flex;
    flex-direction: column;
}

.explain-popup .title {
    font-size: 32rpx;
    line-height: 32rpx;
    color: #333;
    margin-top: 39rpx;
    margin-bottom: 63rpx;
    margin-left: 127rpx;
    margin-right: 127rpx;
}

.explain-popup .close {
    position: absolute;
    right: 26rpx;
    top: 24rpx;
}

.explain-popup .explain-info {
    font-size: 28rpx;
    line-height: 32rpx;
    color: #333;
    display: flex;
    flex-direction: row;
}

.explain-popup .explain-info .label {
    width: 36rpx;
    height: 36rpx;
    border-radius: 50%;
    background: #3b95fa;
    margin-left: 40rpx;
    margin-right: 20rpx;
    color: #fff;
    font-size: 22rpx;
    display: flex;
    justify-content: center;
    align-items: center;
}

.explain-popup .explain-info .text {
    width: 389rpx;
    text-align: justify;
}

.explain-popup .address-explain {
    width: 448rpx;
    height: 168rpx;
    margin: 30rpx 40rpx;
}

.goods-type-popup {
    width: 100%;
    height: 619rpx;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.goods-type-popup .title {
    margin-top: 39rpx;
    margin-bottom: 59rpx;
    color: #666;
    font-size: 32rpx;
    line-height: 40rpx;
}

.goods-type-popup .goods-type-list {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
}

.goods-type-popup .goods-type-list .goods-type-item {
    width: 210rpx;
    height: 66rpx;
    line-height: 66rpx;
    text-align: center;
    margin: 0 15rpx 28rpx 15rpx;
    border: 1px solid #999;
    border-radius: 10rpx;
    font-size: 28rpx;
    color: #999;
}

.goods-type-popup .goods-type-list .goods-type-item-selected {
    width: 210rpx;
    height: 66rpx;
    line-height: 66rpx;
    text-align: center;
    border-radius: 10rpx;
    font-size: 28rpx;
    margin: 0 15rpx 28rpx 15rpx;
    border: 1px solid #3b95fa;
    background: #d8eafe;
    color: #3b95fa;
}

.goods-type-popup .other-goods-type {
    width: 690rpx;
    height: 160rpx;
    border: 1px solid #999;
    border-radius: 10rpx;
}

.goods-type-popup .other-goods-type textarea {
    width: 630rpx;
    height: 100rpx;
    margin-top: 30rpx;
    margin-left: 30rpx;
    font-size: 28rpx;
    color: #333;
}

.goods-type-popup .other-goods-type .other-goods-type-place-holder {
    color: #ccc;
    font-size: 28rpx;
}

.goods-type-popup .confirm {
    width: 690rpx;
    height: 80rpx;
    margin-top: 30rpx;
    background: #3b95fa;
    border-radius: 10rpx;
    line-height: 80rpx;
    text-align: center;
    color: #fff;
}

.mb100 {
    margin-bottom: 100rpx;
}

.copy-dialog-popup .title {
    color: #fff;
    background: #3b95fa;
    padding: 20rpx;
    font-size: 32rpx;
    text-align: center;
}

.copy-dialog-popup {
    width: 540rpx;
}

.copy-dialog-body {
    font-size: 30rpx;
    padding: 40rpx 40rpx 50rpx;
}

.copy-dialog-body view:not(:last-child) {
    margin-bottom: 10rpx;
}

.copy-dialog-foot {
    display: flex;
    align-items: center;
}

.copy-dialog-foot view {
    width: 50%;
    text-align: center;
    padding: 30rpx 0;
    border-top: 2rpx solid #d2d3d5;
}

.copy-dialog-foot .no-use {
    border-right: 2rpx solid #d2d3d5;
    font-size: 34rpx;
}

.copy-dialog-foot .use {
    font-size: 34rpx;
    color: #3b95fa;
}

.errorcolor {
    color: #ff8a00;
}
.courierConfig {
	background: #F3F3F3;
	position: relative;
	.bottom-print-btn-box {
		padding: 24rpx 30rpx 50rpx;
		background-color: #FFFFFF;
		display: flex;
		align-items: center;
		justify-content: center;
		.print-pre-button {
			height: 80rpx;
			width: 330rpx;
			font-size: 34rpx;
			border-radius: 8rpx;
			color: #3B95FA;
			border: 1rpx solid #3B95FA;
		}
		.print-button {
			height: 80rpx;
			width: 330rpx;
			border-radius: 8rpx;
			font-size: 34rpx;
		}
	}
	.print-box {
		padding-bottom: 20rpx;
		
		.private-info {
			.private-info-column {
				display: flex;
				align-items: center;
				justify-content: space-between;
				background-color: #F7FBFF;
				padding: 20rpx 10rpx 20rpx 30rpx;
				border-bottom: 1rpx solid #E6E6E6;
				.private-info-column-left {
					font-size: 28rpx;
					font-weight: 400;
					color: #333333;
				}
			}
			.private-info-title {
				padding: 30rpx 30rpx 30rpx 30rpx;
				background-color: #FFFFFF;
				font-size: 28rpx;
				font-weight: 500;
				color: #333333;
				position: relative;
			}
		}
		.print-column {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 20rpx 30rpx;
			background-color: #FFFFFF;
			border-bottom: 1rpx solid #E6E6E6;
			min-height: 60rpx;
			.print-column-left {
				display: flex;
				align-items: center;
				.print-image {
					width: 70rpx;
					height: 70rpx;
					padding-right: 20rpx;
				}
				.print-name {
					font-size: 28rpx;
					color: #333333;
				}
			}
			.print-column-right {
				display: flex;
				align-items: center;
				font-size: 28rpx;
				font-weight: 500;
				color: #333333;
			}
		}
	}
	.bottom-btn-box {
		padding: 24rpx 30rpx 50rpx 30rpx;
		position: absolute;
		bottom: 0;
		left: 0;
		width: calc(100% - 60rpx);
		background-color: #FFFFFF;
		.next-button {
			height: 80rpx;
			line-height: 75rpx;
		}
		.bottom-button {
			border-radius: 8rpx;
			height: 80rpx;
			font-size: 34rpx;
		}
	}
	.courier-box {
		padding-bottom: 176rpx;
		.courier-list {
			.increment-info {
				.increment-info-column {
					display: flex;
					align-items: center;
					justify-content: space-between;
					background-color: #F7FBFF;
					padding: 20rpx 30rpx;
					border-bottom: 1px solid #E6E6E6;
					height: 70rpx;
					.increment-info-column-left {
						font-size: 28rpx;
						font-weight: 400;
						color: #333333;
					}
				}
				.increment-info-title {
					padding: 10rpx 30rpx 30rpx 30rpx;
					background-color: #FFFFFF;
					font-size: 28rpx;
					font-weight: 500;
					color: #333333;
					position: relative;
				}
			}
			.courier-column {
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 20rpx 30rpx;
				background-color: #FFFFFF;
				.courier-column-left {
					display: flex;
					align-items: center;
					.courier-iamge {
						width: 64rpx;
						height: 64rpx;
					}
					.courier-info {
						padding-left: 20rpx;
						.courier-name {
							display: flex;
							align-items: center;
							.eface-name {
								font-size: 28rpx;
								font-weight: 500;
								color: #333333;
							}

							.share-image {
								width: 30rpx;
								height: 30rpx;
							}
						}
						.courier-id {
							font-size: 26rpx;
							padding-top: 8rpx;
							font-weight: 400;
							color: #999999;
						}
						.eface-money {
							font-size: 26rpx;
							font-weight: 400;
							color: #999999;
						}
					}
				}
			}
		}
	}
	.courier-text {
		font-size: 28rpx;
		font-weight: 500;
		color: #333333;
		padding: 0 30rpx 10rpx 30rpx;
		background-color: #FFFFFF;
		display: flex;
		align-items: center;
		.help-image {
			width: 28rpx;
			height: 28rpx;
			padding-left: 10rpx;
		}
	}
	.title {
		font-size: 32rpx;
		color: #333;
		padding: 37rpx 30rpx;
		text-align: center;
		position: relative;
		background-color: #FFFFFF;
		.close {
			position: absolute;
			top: 30rpx;
			left: 30rpx;
		}
	}
}
.printConfig {
    background: #F3F3F3;
	position: relative;
}

.printConfig .title {
    font-size: 32rpx;
    color: #333;
    padding: 37rpx 30rpx;
	text-align: center;
	position: relative;
	.close {
		position: absolute;
		top: 30rpx;
		left: 30rpx;
	}
}

.printConfig .configlist {
    display: flex;
    justify-content: space-between;
    font-size: 28rpx;
    color: #333;
    border-bottom: 2rpx solid #d9d9d9;
    padding: 30rpx 0;
    margin-bottom: 100rpx;
}

.printConfig .configlist .printValue {
    display: flex;
    justify-content: space-between;
    color: #b2b2b2;
}

.printConfig .submit-btn {
    margin-top: 30rpx;
}

.printConfig .configlist .printValue .courierColor {
    color: #3b95fa;
}

.wordWarp {
    word-wrap: break-word;
}

.template-name {
    font-size: 24rpx;
    color: #999;
    margin-top: 16rpx;
}
</style>

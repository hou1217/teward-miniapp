<template>
  <block>
    <!-- 更多操作 -->
    <view v-if="!cancel_show" class="cancel_box">
      <view class="mask" @tap="onClose"></view>
      <!-- 没有提交给快递员 -->
      <view :class="'cancel_content ' + (animation_cancel ? 'cancel_content_active' : '')">
        <view class="cancel_cont">
          <view
            v-if="
              !list.billCode &&
                list.agentStatus !== 10 &&
                list.agentStatus !== 1 &&
                list.agentStatus !== 3 &&
                (list.platformId === 'LocalOffline' || list.platformId === 'LocalStore')
            "
            class="cont"
            @tap.stop.prevent="handleEditExpress"
            >编辑快递</view
          >
          <view
            v-if="
              !get_face &&
                !canShowFaceBtn &&
                list.agentStatus !== 1 &&
                list.agentStatus !== 3 &&
                list.agentStatus !== 10
            "
            class="cont"
            @tap.stop.prevent="onGetBillCode"
          >
            获取面单
          </view>
          <view
            v-if="
              !get_face &&
                canShowFaceBtn &&
                list.platStatus !== '0' &&
                list.platStatus != '1' &&
                list.agentStatus !== 1 &&
                list.agentStatus !== 3 &&
                list.agentStatus !== 10
            "
            class="cont"
            @tap.stop.prevent="onSubmitToExpressor"
          >
            提交给快递员
          </view>
          <view v-if="!repeat_print && list.agentStatus !== 1 && list.agentStatus !== 3" class="cont" @tap="onDelete"
            >删除订单</view
          >
          <view
            v-if="(list.agentStatus === 0 || list.agentStatus === 2) && !get_face && list.platformId !== 'LocalStore'"
            class="cont"
            @tap="submitSupplier"
            >提交给供货商</view
          >
          <view
            v-if="list.printStatus != 3 && (list.agentStatus === 1 || list.agentStatus === 3)"
            class="cont"
            @tap="cancelProxyOrder"
            >撤回订单</view
          >

          <!-- 已打印 更多操作 -->
          <!-- <button data-id="{{list.billCode}}" open-type="share" hidden='{{!repeat_print}}' class='cont'>分享物流</button> -->
          <!-- <view hidden='{{!repeat_print}}' class='cont' catchtap='onShare'>分享物流</view> -->
          <view v-if="repeat_print" class="cont" @tap.stop.prevent="onResend">再寄一单</view>
          <view v-if="repeat_print" class="cont" @tap.stop.prevent="onRepeat">原单重打</view>
        </view>
        <view class="white" @tap="onClose">取消</view>
      </view>
    </view>
    <!-- 电子面单弹框 -->
    <van-popup
      borderStyle="border-radius: 22rpx 22rpx 0 0"
      :show="efaceShow"
      position="bottom"
      custom-class="explain-popup-root"
      @close="closeEfaceShow"
      @touchmove.native.stop.prevent="catchtouchmove"
    >
      <view class="courierConfig" @tap="blurTooltip">
        <view class="title">
          <text>获取面单</text>

          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeEfaceShow" />
        </view>
        <view class="courier-text" @tap="openEfaceTips">
          <text>单号源</text>
          <image
            src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
            class="help-image"
          ></image>
        </view>
        <yayun-alert></yayun-alert>
        <view class="courier-box">
          <scroll-view scroll-y="true" class="scroll-class">
            <view class="courier-list">
              <radio-group>
                <view v-for="(item, index) in efaceList" :key="index">
                  <view class="courier-column" @tap="radioChange(index)">
                    <view class="courier-column-left">
                      <image
                        v-if="item.type === 'cainiao'"
                        class="courier-iamge"
                        src="https://fscdn.zto.com/fs41/M03/12/95/CgRRbWTsFWqAOjybAAAQcwC5d3k457.png"
                      ></image>
                      <image
                        v-else-if="item.type === 'xie'"
                        class="courier-iamge"
                        src="https://fscdn.zto.com/fs41/M08/12/94/CgRRbWTsFSiAHaJAAAAJo01s6Lg959.png"
                      ></image>
                      <image
                        v-else-if="item.type === 'pu'"
                        class="courier-iamge"
                        src="https://fscdn.zto.com/fs41/M08/12/83/CgRRbWTsDQaAOt_CAAAHmeHdrxY194.png"
                      ></image>
                      <view class="courier-info">
                        <view class="courier-name" @tap.stop="shareTips(item)">
                          <text v-if="item.type === 'pu' || item.type === 'cainiao'" class="eface-name"
                            >{{ item.expressName }}<text v-if="item.siteName">-{{ item.siteName }}</text></text
                          >
                          <text v-if="item.type === 'xie'" class="eface-name"
                            >{{ item.staffName }}<text v-if="item.staffSitename">-{{ item.staffSitename }}</text></text
                          >
                          <image v-if="item.shareFlag" class="share-image" src="/static/images/xiang@2x.png"></image>
                          <zto-tooltip
                            v-if="item.shareFlag"
                            ref="tooltip3"
                            class="account-count-wen"
                            :content="item.contentRight"
                            :placement="index === 0 || index === 1 ? 'bottom' : 'top'"
                            :visible.sync="item.isShangRight"
                          >
                            <image
                              class="account-count-img"
                              src="https://fscdn.zto.com/fs41/M0B/12/94/CgRRbWTsFN6AKEtxAAAGoumuHDk486.png"
                              mode="aspectFit"
                              @tap.stop="shareTips(item)"
                            ></image>
                          </zto-tooltip>
                        </view>
                        <view v-if="item.type === 'pu'" class="courier-id">{{ item.companyId }}</view>
                        <view v-else-if="item.type === 'xie'" class="courier-id">{{ item.staffCode }}</view>
                        <view v-else-if="item.type === 'cainiao'" class="courier-id">{{ item.shopName }}</view>
                        <view v-if="item.shareFrom === 2" class="eface-money">无限额</view>
                        <view v-else-if="item.shareFrom !== 2 && item.type === 'cainiao'" class="eface-money"
                          >余额：{{
                            item.segmentInfo.sheetAmount === null || item.segmentInfo.sheetAmount === undefined
                              ? '-'
                              : item.segmentInfo.sheetAmount
                          }}</view
                        >

                        <view v-else-if="item.shareFrom !== 2 && item.type === 'pu'" class="eface-money"
                          >余额：
                          {{
                            item.electronicCount === null || item.electronicCount === undefined
                              ? '-'
                              : item.electronicCount
                          }}
                        </view>
                        <view v-else-if="item.shareFrom !== 2 && item.type === 'xie'" class="eface-money"
                          >每日额度：
                          {{
                            item.dayLimitCount === -1
                              ? '无限额'
                              : (item.dayLimitCount || 0) + ' (剩余 : ' + (item.dayAvailableCount || 0) + ')'
                          }}
                        </view>
                      </view>
                    </view>
                    <view class="courier-column-right">
                      <radio
                        color="#0659EE"
                        style="transform:scale(0.8)"
                        :value="index"
                        :checked="index === selectEface"
                      />
                    </view>
                  </view>
                  <view v-if="index === selectEface && item.expressNo === 'SF'" class="increment-info">
                    <view class="increment-info-column">
                      <view class="increment-info-column-left">月结（未勾选时默认其它支付方式，可直接打单）</view>
                      <switch
                        :checked="item.selectType"
                        style="transform:scale(0.8)"
                        color="#0659EE"
                        @change="event => selectTypeChange(event, item, index)"
                      />
                    </view>
                  </view>
                  <view
                    v-if="
                      index === selectEface &&
                        item.segmentInfo &&
                        item.segmentInfo.serviceInfos &&
                        item.segmentInfo.serviceInfos.length > 0
                    "
                    class="increment-info"
                  >
                    <view class="increment-info-title">增值服务<view class="trangle"></view></view>
                    <view v-if="list.plateFormId !== 'LocalOffline'" class="increment-list">
                      <view v-for="(item3, index3) in item.segmentInfo.serviceInfos" :key="index3">
                        <view
                          v-if="item3.serviceType === 12"
                          class="increment-column"
                          @tap.stop="showPop('daishou', item3)"
                        >
                          <view class="increment-column-info">
                            <view class="increment-column-left">代收货款</view>
                            <view class="increment-column-right">
                              <text
                                :class="daofuMoney || !item3.power ? 'placeholder' : daishouMoney ? '' : 'placeholder'"
                              >
                                {{
                                  daofuMoney || !item3.power ? '不可选' : daishouMoney ? daishouMoney : '代收货款金额'
                                }}
                              </text>
                              <uni-icons type="right" color="#999999" size="15"></uni-icons>
                            </view>
                          </view>
                          <view v-if="daofuMoney" class="increment-column-tips">代收货款与到付不能同时存在</view>
                        </view>
                        <view
                          v-if="item3.serviceType === 13"
                          class="increment-column"
                          @tap.stop="showPop('daofu', item3)"
                        >
                          <view class="increment-column-info">
                            <view class="increment-column-left">到付</view>
                            <view class="increment-column-right">
                              <text
                                :class="
                                  daishouMoney || baojiaMoney || !item3.power
                                    ? 'placeholder'
                                    : daofuMoney
                                    ? ''
                                    : 'placeholder'
                                "
                              >
                                {{
                                  daishouMoney || baojiaMoney || !item3.power
                                    ? '不可选'
                                    : daofuMoney
                                    ? daofuMoney
                                    : '到付金额'
                                }}
                              </text>
                              <!-- <text>{{daofuMoney ? daofuMoney : '到付金额'}}</text> -->
                              <uni-icons type="right" color="#999999" size="15"></uni-icons>
                            </view>
                          </view>
                          <view v-if="daishouMoney || baojiaMoney" class="increment-column-tips"
                            >到付与代收货款、保价不能同时存在</view
                          >
                        </view>
                        <view
                          v-if="item3.serviceType === 14"
                          class="increment-column"
                          @tap.stop="showPop('baojia', item3)"
                        >
                          <view class="increment-column-info">
                            <view class="increment-column-left">保价</view>
                            <view class="increment-column-right">
                              <text
                                :class="daofuMoney || !item3.power ? 'placeholder' : baojiaMoney ? '' : 'placeholder'"
                              >
                                {{ daofuMoney || !item3.power ? '不可选' : baojiaMoney ? baojiaMoney : '保价金额' }}
                              </text>
                              <!-- <text>保价金额</text> -->
                              <uni-icons type="right" color="#999999" size="15"></uni-icons>
                            </view>
                          </view>
                          <view v-if="daofuMoney" class="increment-column-tips">保价与到付不能同时存在</view>
                        </view>
                      </view>
                    </view>
                    <view
                      v-for="(item2, index2) in item.segmentInfo.serviceInfos"
                      v-if="
                        item2.serviceType === 10 ||
                          item2.serviceType === 11 ||
                          item2.serviceType === 0 ||
                          item2.serviceType === 15 ||
                          item2.serviceType === 26
                      "
                      :key="index2"
                      class="increment-info-column"
                    >
                      <view class="increment-info-column-left">{{ item2.serviceName }}</view>
                      <view v-if="!item2.power" class="no-permission-text">无权限</view>
                      <switch
                        v-else
                        :checked="item.isSelected"
                        style="transform:scale(0.8)"
                        color="#0659EE"
                        @change="event => incrementChange(event, item2, index2)"
                      />
                    </view>
                  </view>
                </view>
              </radio-group>
            </view>
          </scroll-view>
        </view>
        <view class="bottom-btn-box">
          <button v-if="!print_select_eface" class="next-button" type="primary" @tap="submitGetEface">确认</button>
          <button v-else class="next-button" type="primary" @tap="goNext">下一步</button>
        </view>
      </view>
    </van-popup>
    <van-popup
      :show="incrementVisible"
      borderClass="pop-border-radius"
      customClass="pop-important"
      position="center"
      @touchmove.native.stop.prevent="onTouchMove"
      @close="closeIncrementPop"
    >
      <view class="increment-money-pop">
        <view class="increment-money-header">{{
          type === 'daishou' ? '代收' : type === 'baojia' ? '保价' : type === 'daofu' ? '到付' : ''
        }}</view>
        <!-- 				<image class="close-btn" @tap.stop="onClosePhone" src="/pagesPackage/static/image/shanchu@2x.png"></image> -->
        <view class="increment-money-input-volumn">
          <view class="increment-money-box">
            <input
              v-model.trim="money"
              class="increment-money-input"
              placeholder-class="placeholder32"
              type="digit"
              :placeholder="incrementPlaceholder"
            />
            <view class="increment-money-unit">元</view>
          </view>
          <view class="increment-tips">
            {{
              type === 'daishou'
                ? '代收金额最多支持一万元'
                : type === 'baojia'
                ? '保价金额最多支持三万元'
                : type === 'daofu'
                ? '到付金额最多支持200元'
                : ''
            }}
          </view>
        </view>

        <view class="bottom-btn">
          <view
            v-if="
              (type === 'daishou' && daishouMoney) ||
                (type === 'baojia' && baojiaMoney) ||
                (type === 'daofu' && daofuMoney)
            "
            class="cancel-btn"
            @tap="clearIncrementPop"
          >
            {{ type === 'daishou' ? '取消代收' : type === 'baojia' ? '取消保价' : type === 'daofu' ? '取消到付' : '' }}
          </view>
          <view v-else class="cancel-btn" @tap="closeIncrementPop">取消</view>
          <view class="confirm-btn" @tap="sureIncrementPop">确认</view>
        </view>
      </view>
    </van-popup>
    <!-- 打印确认弹框 -->
    <van-popup
      borderStyle="border-radius: 22rpx 22rpx 0 0"
      :show="nowPrintShow"
      position="bottom"
      custom-class="explain-popup-root"
      @close="closePrintShow"
      @touchmove.native.stop.prevent="catchtouchmove"
    >
      <view class="courierConfig">
        <scroll-view scroll-y="true" style="max-height: 100vh;">
          <view class="title">
            <text>打印确认</text>

            <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closePrintShow" />
          </view>
          <view class="courier-text"><text>打印机设置</text></view>
          <view class="print-box">
            <view class="print-column">
              <view class="print-column-left">
                <image
                  class="print-image"
                  src="https://fscdn.zto.com/fs41/M07/81/1B/CgRReWTsDF6AScIbAAALN_jy5xU041.png"
                ></image>
                <view v-if="!state.userLastPrinter" class="print-name">快去设置您的打印设备吧</view>
                <view v-else class="print-name"
                  >{{ state.userLastPrinter.flag == '0' ? '蓝' : '云' }}{{ ' '
                  }}{{ state.userLastPrinter.deviceLabel }}</view
                >
              </view>
              <view class="print-column-right" @tap="printSelect">
                <view>{{ state.connectedPrinter ? '已连接' : '去连接' }}</view>
                <uni-icons type="right" color="#999999" size="15"></uni-icons>
              </view>
            </view>
            <view class="print-column" @tap="goTemplate">
              <view class="print-column-left"><view class="print-name">选择打印模板</view></view>
              <view class="print-column-right">
                <view>{{ state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单' }}</view>
                <uni-icons type="right" color="#999999" size="15"></uni-icons>
              </view>
            </view>
            <view
              v-if="
                (!list.billInfo && efaceList && efaceList[selectEface] && efaceList[selectEface].type !== 'cainiao') ||
                  (list.billInfo && (list.billInfo.eorderType === 1 || list.billInfo.eorderType === 4))
              "
              class="private-info"
            >
              <view class="private-info-title">隐私服务<view class="trangle"></view></view>
              <view v-for="(item, index) in privateList" :key="index" class="private-info-column">
                <view class="private-info-column-left">{{ item.label }}</view>
                <switch
                  style="transform:scale(0.8)"
                  color="#0659EE"
                  :checked="item.checked"
                  @change="event => incrementPrivatyChange(event, item, index)"
                />
              </view>
            </view>
          </view>
          <view class="bottom-print-btn-box">
            <button v-if="!repeat_print" class="print-pre-button" type="default" plain="true" @tap="goPreview">
              上一步
            </button>
            <button v-if="!repeat_print" class="print-button" type="primary" @tap="handlePrintOrder">立即打印</button>
            <button
              v-if="repeat_print"
              style="width: 100%;"
              class="print-button"
              type="primary"
              @tap="handlePrintOrder"
            >
              立即打印
            </button>
          </view>
        </scroll-view>
      </view>
    </van-popup>
    <!-- 提交给快递员打印弹窗 -->
    <van-popup
      borderStyle="border-radius: 22rpx 22rpx 0 0"
      :show="courierVisible"
      position="bottom"
      custom-class="explain-popup-root"
      @close="closeCourier"
      @touchmove.native.stop.prevent="catchtouchmove"
    >
      <view class="courierConfig">
        <view class="title">
          <text>提交给快递员</text>
          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeCourier" />
        </view>
        <view class="courier-text">业务员</view>
        <view class="courier-box">
          <scroll-view scroll-y="true" class="scroll-class">
            <view class="courier-list">
              <radio-group>
                <view v-for="(item, index) in courierList" :key="item.staffCode">
                  <view class="courier-column">
                    <view class="courier-column-left">
                      <image
                        class="courier-iamge"
                        src="https://fscdn.zto.com/fs41/M05/81/2D/CgRReWTsFJuACJhoAAAVwhulb8w776.png"
                      ></image>
                      <view class="courier-info">
                        <view class="courier-name">{{ item.staffName }}</view>
                        <view class="courier-id">{{ item.staffCode }}</view>
                      </view>
                    </view>
                    <view class="courier-column-right">
                      <radio
                        style="transform:scale(0.8)"
                        color="#0659EE"
                        :value="index"
                        :checked="index === selectCourier"
                        @tap="radioCourierChange(index)"
                      />
                    </view>
                  </view>
                  <view
                    v-if="
                      index === selectCourier &&
                        item.segmentInfo.serviceInfos &&
                        item.segmentInfo.serviceInfos.length > 0
                    "
                    class="increment-info"
                  >
                    <view class="increment-info-title">增值服务<view class="trangle"></view></view>
                    <view v-if="list.plateFormId !== 'LocalOffline'" class="increment-list">
                      <view v-for="(item3, index3) in item.segmentInfo.serviceInfos" :key="index3">
                        <view
                          v-if="item3.serviceType === 12"
                          class="increment-column"
                          @tap.stop="showPop('daishou', item3)"
                        >
                          <view class="increment-column-info">
                            <view class="increment-column-left">代收货款</view>
                            <view class="increment-column-right">
                              <text
                                :class="daofuMoney || !item3.power ? 'placeholder' : daishouMoney ? '' : 'placeholder'"
                              >
                                {{
                                  daofuMoney || !item3.power ? '不可选' : daishouMoney ? daishouMoney : '代收货款金额'
                                }}
                              </text>
                              <uni-icons type="right" color="#999999" size="15"></uni-icons>
                            </view>
                          </view>
                          <view v-if="daofuMoney" class="increment-column-tips">代收货款与到付不能同时存在</view>
                        </view>
                        <view
                          v-if="item3.serviceType === 13"
                          class="increment-column"
                          @tap.stop="showPop('daofu', item3)"
                        >
                          <view class="increment-column-info">
                            <view class="increment-column-left">到付</view>
                            <view class="increment-column-right">
                              <text
                                :class="
                                  daishouMoney || baojiaMoney || !item3.power
                                    ? 'placeholder'
                                    : daofuMoney
                                    ? ''
                                    : 'placeholder'
                                "
                              >
                                {{
                                  daishouMoney || baojiaMoney || !item3.power
                                    ? '不可选'
                                    : daofuMoney
                                    ? daofuMoney
                                    : '到付金额'
                                }}
                              </text>
                              <!-- <text>{{daofuMoney ? daofuMoney : '到付金额'}}</text> -->
                              <uni-icons type="right" color="#999999" size="15"></uni-icons>
                            </view>
                          </view>
                          <view v-if="daishouMoney || baojiaMoney" class="increment-column-tips"
                            >到付与代收货款、保价不能同时存在</view
                          >
                        </view>
                        <view
                          v-if="item3.serviceType === 14"
                          class="increment-column"
                          @tap.stop="showPop('baojia', item3)"
                        >
                          <view class="increment-column-info">
                            <view class="increment-column-left">保价</view>
                            <view class="increment-column-right">
                              <text
                                :class="daofuMoney || !item3.power ? 'placeholder' : baojiaMoney ? '' : 'placeholder'"
                              >
                                {{ daofuMoney || !item3.power ? '不可选' : baojiaMoney ? baojiaMoney : '保价金额' }}
                              </text>
                              <!-- <text>保价金额</text> -->
                              <uni-icons type="right" color="#999999" size="15"></uni-icons>
                            </view>
                          </view>
                          <view v-if="daofuMoney" class="increment-column-tips">保价与到付不能同时存在</view>
                        </view>
                      </view>
                    </view>
                    <view
                      v-for="(item2, index2) in item.segmentInfo.serviceInfos"
                      v-if="
                        item2.serviceType === 10 ||
                          item2.serviceType === 11 ||
                          item2.serviceType === 0 ||
                          item2.serviceType === 15
                      "
                      :key="index2"
                      class="increment-info-column"
                    >
                      <view class="increment-info-column-left">{{ item2.serviceName }}</view>
                      <view v-if="!item2.power" class="no-permission-text">无权限</view>
                      <switch
                        v-else
                        :checked="item.isSelected"
                        style="transform:scale(0.8)"
                        color="#0659EE"
                        @change="event => incrementCourierChange(event, item2, index2)"
                      />
                    </view>
                  </view>
                </view>
              </radio-group>
            </view>
          </scroll-view>
        </view>
        <view class="bottom-btn-box"
          ><button class="bottom-button" type="primary" @tap="onSelectedCourierlist">确认</button></view
        >
      </view>
    </van-popup>
    <!-- 快递员弹窗 -->
    <!--        <van-popup :show="courierVisible" customClass="popup" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeCourier" @click-overlay="closeCourier">
            <view class="PrinterTotol">
                <text :data-item="item" @tap.stop.prevent="onSelectedCourierlist(item)" v-for="(item, index) in staff" :key="index">{{ item.staffName }}</text>
            </view>
            <view class="PrinterTotol">
                <text @tap.stop.prevent="closeCourier">取消</text>
            </view>
        </van-popup> -->

    <!-- 提交给供货商 -->
    <van-popup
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
              {{
                !supplierItem
                  ? '请选择供货商'
                  : (supplierItem.userName || supplierItem.wxNickname || '') + ' ' + supplierItem.companyName
              }}
            </text>
            <i-icon type="enter" :size="40" color="#999" style="display: flex" />
          </view>
        </view>
        <view class="submit-btn" data-str="courier" @tap="submitSupplierConfig">确定</view>
      </view>
    </van-popup>
    <!-- 单号源说明弹窗 -->
    <van-popup
      :show="efaceTipsVisible"
      borderClass="pop-bottom-border-radius"
      customClass="pop-important"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeEfaceTips"
      @click-overlay="closeEfaceTips"
    >
      <view class="eface-tips">
        <view class="title">
          <text>单号源</text>
          <i-icon type="close" color="#333" :size="40" class="close" @tap.native.stop.prevent="closeEfaceTips" />
        </view>
        <view class="eface-content">
          <scroll-view scroll-y="true" class="eface-scroll">
            <view class="eface-content-text">
              一、单号源是什么？有哪些类型？
            </view>
            <view class="eface-content-text">
              单号源是商家和物流公司合作的电子面单账号，向商家提供的打单发货所需要的面单服务。目前快递管家小程序支持单号源包括普通电子面单、协议快递员。您也可以登录快递管家网页端https://vip.zto.com，享受更多如淘宝、抖音、京东、快手等电子面单服务
            </view>
            <view class="eface-content-text">
              二、支持哪些物流公司的电子面单？
            </view>
            <view class="eface-content-text">
              快递管家支持多家物流公司打单发货，如中通快递、顺丰快递、申通快递、圆通快递、韵达快递、EMS、宅急送、百世快递等等。
            </view>
            <view class="eface-content-text">三、中通电子面单支持哪些服务</view>
            <view class="eface-content-text"
              >1、中通好快：在指定服务范围和寄递时间内收寄，实行标准定价，提供时效承诺，加以“时效保障”、“标准服务”、“快速理赔”为支撑为客户提供“稳定、安全、可靠”的高品质、门到门快递服务</view
            >
            <view class="eface-content-text"
              >2、中通飞快：在指定服务范围和寄递时间内收寄，由总部统一配置可开通线路的航空资源，加以“时效保障”、“标准服务”、“快速理赔”为支撑，建立起针对中高端客户市场标准时效快递产品</view
            >
            <view class="eface-content-text"
              >3、代收：适合买卖双方需要担保方的情况，中通代您向客户收取货款，可选择1天或3天自动回款到您的账户，回款状态和账目实时可查，打消买卖双方的交易顾虑</view
            >
            <view class="eface-content-text">4、保价：适合价格较高，对安全性要求较高的客户，我们承诺保丢报损</view>
            <view class="eface-content-text">5、到付：适合买家承担物流费费用的场景</view>
            <view class="eface-content-text"
              >6、中通标快：针对中高端客户提供的派前电联、主动售后等多项高品质服务的增值服务产品</view
            >
            <view class="eface-content-text"
              >7、签单返还：适合文件等资料签收并返回的场景，保障往返运输的时效以及包裹的安全</view
            >
            <view class="eface-content-text"
              >更多服务介绍，可以在登录快递管家网点端https://vip.zto.com ，在基础设置-电子面单-增值服务申请
              中可以看到详情的服务介绍，并支持在线申请权限。后面小程序也将支持增值权限申请，敬请关注。</view
            >
          </scroll-view>
        </view>
      </view>
    </van-popup>
  </block>
</template>

<script>
import iIcon from '@/components/icon/index'
import vanPopup from '@/components/popup/index'
import yayunAlert from '@/components/yayunAlert/yayunAlert'


import { getCustomerUserInfo } from '@/api/userInfo'
import {
  zztOrderNumberBat,
  ZZTOrderNumber,
  getStaffInfoByCode,
  sumbitProxyOrder,
  cancelProxyOrder
} from '@/utils/service'
import {
  checkPrintOrderMini,
  getUserElectrialInfoMini
} from '@/api/print/print'

import { storeOrderDeleteApi, getBillCodeAheadApi } from '@/api/shortVersion'
import { getShareElectronicAccountAmountApi } from '@/api/sheetListManage/index'
import { BleUtil } from '@/service/blePrinter'
import { checkStarTemplateAndUnNormalElectornic } from '@/utils/template_util'
import { safeStateMixin } from '@/utils/mixins/safeStateMixin'

const app = getApp()
export default {
  components: {
    iIcon,
    vanPopup,
    yayunAlert
  },
  mixins: [safeStateMixin],
  props: {
    supplierItem: {
      type: Object,
      default: null
    }
  },
  data() {
    return {
      circle: '/static/pages/images/info_circle.png',
      current_id: -1,

      list: {
        billCode: '',
        agentStatus: 0,
        printStatus: 0
      },

      staff: [],
      face: [],
      cancel_show: true,
      animation_cancel: false,
      animation_submit: false,
      animation_printer: false,
      animation_get: false,
      repeat_print: false,
      express_print: false,
      submit_express: false,
      get_face: true,
      canShow: true,
      print_select_eface: false,

      // 打印时选择电子面单账户
      courierVisible: false,

      // 供货商弹窗状态控制
      supplierVisible: false,

      print: '',
      template: '',
      efaceList: [],
      courierList: [],
      efaceShow: false,
      nowPrintShow: false,
      privateList: [
        {
          label: '寄件人电话加密',
          value: 1,
          checked: false
        },
        {
          label: '收件人电话加密',
          value: 2,
          checked: false
        },
        {
          label: '寄件人姓名加密',
          value: 3,
          checked: false
        },
        {
          label: '收件人姓名加密',
          value: 4,
          checked: false
        }
      ],
      selectCourier: '',
      selectEface: '',
      incrementList: {
        0: '中通标快',
        1: '优鲜送',
        2: '星联',
        3: '当日达',
        4: '星联同城',
        5: '星联文件',
        7: '冷链尊享',
        8: '冷链优鲜送',
        9: 'VIP尊享',
        10: '中通好快',
        11: '中通飞快',
        12: '代收',
        13: '到付',
        14: '保价'
      },
      getEface: false,
      isPlateForm: false,
      incrementVisible: false,
      incrementPlaceholder: '',
      money: '',
      type: '',
      daishouMoney: '',
      baojiaMoney: '',
      daofuMoney: '',
      state: {},
      efaceTipsVisible: false,
      canShowFaceBtn: true,
      noClick: true
    }
  },
  /* 就是👇这句 记得加上 ❗️❗️ */
  options: { styleIsolation: 'shared' },
  watch: {
    supplierItem: {
      handler(newValue, oldValue) {
        this.setData({
          supplierItem: newValue
        })
      },

      immediate: true,
      deep: true
    }
  },
  mounted() {
    this.state = app.globalData.store.getters
  },
  methods: {
    openEfaceTips() {
      this.efaceTipsVisible = true
    },
    closeEfaceTips() {
      this.efaceTipsVisible = false
    },
    /**
     * 打印机选择
     */
    printSelect() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: `/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder`
      })
    },
    goTemplate() {
      // 进入模板管理页面
      uni.navigateTo({
        url: '/pagesPackage/sheetTemplate/sheetTemplate?from=print'
      })
    },
    closeEfaceShow() {
      this.efaceShow = false
      this.getEface = false
    },
    goPreview() {
      this.efaceShow = true
      this.nowPrintShow = false
    },

    async submitGetEface() {
      if (this.noClick) {
        this.noClick = false
        setTimeout(() => {
          this.noClick = true
        }, 2000)
      } else {
        return false
      }
      if (this.selectEface === null || this.selectEface === '') {
        uni.showToast({
          title: '请选择电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      const serviceInfos =
        this.efaceList[this.selectEface].segmentInfo && this.efaceList[this.selectEface].segmentInfo
          ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || []
          : []
      const selectedService = serviceInfos
        .filter(i => {
          return i.isSelected
        })
        .map(j => j.serviceType)
      // console.log(selectedService,"====选择的增值====")
      // console.log("手机号===>>",this.list.recMobile,this.list.recPhone)
      if (selectedService.includes(26)) {
        if (!this.list.recMobile) {
          uni.showToast({
            title: '密钥签收服务要求收件人手机号不能为空',
            mask: true,
            icon: 'none'
          })
          return
        }
      }

      if (
        (selectedService.includes(10) && selectedService.includes(11)) ||
        (selectedService.includes(0) && selectedService.includes(11)) ||
        (selectedService.includes(10) && selectedService.includes(0))
      ) {
        uni.showModal({
          title: '提示',
          content: '中通标快，中通好快和中通飞快互斥，只能选择一种增值进行打印',
          confirmText: '我知道了',
          showCancel: false,
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return false
      }
      uni.showLoading()
      const orderIds = [this.list.kdgjOrderId]
      const eface = this.efaceList[this.selectEface]
      // const appreciationList = this.efaceList[this.selectEface].segmentInfo.serviceInfos.filter(item => {
      // 	return item.isSelected;
      // });
      const appreciationList = []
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
      if (eface && eface.type === 'cainiao') {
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
      serviceInfos.forEach(item => {
        if (item.serviceType === 12 && this.daishouMoney) {
          appreciationList.push({
            serviceCode: item.serviceCode,
            serviceName: item.serviceName,
            serviceType: item.serviceType,
            apperciationParmValue: this.daishouMoney,
            apperciationParmType: null
          })
        } else if (item.serviceType === 13 && this.daofuMoney) {
          appreciationList.push({
            serviceCode: item.serviceCode,
            serviceName: item.serviceName,
            serviceType: item.serviceType,
            apperciationParmValue: this.daofuMoney,
            apperciationParmType: null
          })
        } else if (item.serviceType === 14 && this.baojiaMoney) {
          appreciationList.push({
            serviceCode: item.serviceCode,
            serviceName: item.serviceName,
            serviceType: item.serviceType,
            apperciationParmValue: this.baojiaMoney,
            apperciationParmType: null
          })
        } else if (item.isSelected) {
          appreciationList.push({
            serviceCode: item.serviceCode,
            serviceName: item.serviceName,
            serviceType: item.serviceType,
            apperciationParmValue: null,
            apperciationParmType: null
          })
        }
      })

      const param = {
        orderIds: JSON.stringify(orderIds),
        // payType: eface.payType ? eface.payType.toString() : '3',
        expressNo: eface?.expressCode || eface?.expressNo || 'ZTO',
        appreciationParmInfos: JSON.stringify(appreciationList),
        tbSheetInfo: JSON.stringify(tbSheetInfo),
        staffCode: eface && eface.type === 'xie' ? eface.staffCode || eface.shareSheetAccount : '',
        offLineSheetId:
          eface && eface.type === 'pu' ? eface.companyId : eface && eface.type === 'cainiao' ? eface.id : '',
        eOrderType:
          eface && eface.type === 'pu'
            ? 1
            : eface && eface.type === 'cainiao'
            ? 2
            : eface && eface.type === 'xie'
            ? 4
            : '',
        shareId: eface && eface.shareFlag ? (eface && eface.type === 'pu' ? eface.electronicId : eface.id) : null,
        version: '4',
        shareSheetType: eface?.shareFrom || '',
        takeSiteName: eface?.siteName || '',
        takeSiteCode: eface?.siteCode || '',
        payType:
          eface?.expressNo === 'SF' || eface?.expressNo === 'EMS' || eface?.expressNo === 'ZJS'
            ? eface?.selectType
              ? 3
              : 1
            : 3
      }
      const res = await getMailNo(param)
      uni.hideLoading()
      this.efaceShow = false
      if (res.status) {
        if (res.result.errorList.length > 0) {
          if (res.result.errorList[0].message.indexOf('未实名') > -1) {
            uni.showModal({
              title: '温馨提示',
              content: `您的实名信息已失效，请重新填写实名信息`,
              cancelText: '取消',
              confirmText: '去实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  app.globalData.putPreloadData(
                    'apply',
                    Promise.all([
                      getStaffInfoByCode({
                        request: JSON.stringify({
                          staffCode: eface.expressCode
                        })
                      }),
                      getCustomerUserInfo()
                    ])
                  )
                  app.globalData.query = {}
                  uni.navigateTo({
                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${eface.expressCode}&from=realName`
                  })
                } else if (res.cancel) {
                }
              }
            })
            return
          }

          uni.showModal({
            title: '提示',
            content: res.result.errorList[0].message,
            showCancel: false
          })
        } else {
          uni.showModal({
            title: '提示',
            content: '获取面单成功',
            showCancel: false
          })
          this.$emit('refresh', {
            detail: ''
          })
        }
      } else {
        if (res.message.indexOf('未实名') > -1) {
          uni.showModal({
            title: '温馨提示',
            content: `您的实名信息已失效，请重新填写实名信息`,
            cancelText: '取消',
            confirmText: '去实名',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                app.globalData.putPreloadData(
                  'apply',
                  Promise.all([
                    getStaffInfoByCode({
                      request: JSON.stringify({
                        staffCode: eface.expressCode
                      })
                    }),
                    getCustomerUserInfo()
                  ])
                )
                app.globalData.query = {}
                uni.navigateTo({
                  url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${eface.expressCode}&from=realName`
                })
              } else if (res.cancel) {
              }
            }
          })
          return
        }

        uni.showModal({
          title: '提示',
          content: res.message,
          showCancel: false
        })
      }
    },
    goNext() {
      if (this.selectEface === null || this.selectEface === '') {
        uni.showToast({
          title: '请选择电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      const serviceInfos = this.efaceList[this.selectEface].segmentInfo
        ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || []
        : []
      const selectedService = serviceInfos
        .filter(i => {
          return i.isSelected
        })
        .map(j => j.serviceType)
      // 增值选了密钥签收，需要校验收件人手机号
      // console.log(selectedService,"====选择的增值====")
      if (selectedService.includes(26)) {
        if (!this.list.recMobile) {
          uni.showToast({
            title: '密钥签收服务要求收件人手机号不能为空',
            mask: true,
            icon: 'none'
          })
          return
        }
      }

      if (
        (selectedService.includes(10) && selectedService.includes(11)) ||
        (selectedService.includes(0) && selectedService.includes(11)) ||
        (selectedService.includes(10) && selectedService.includes(0))
      ) {
        uni.showModal({
          title: '提示',
          content: '中通标快，中通好快和中通飞快互斥，只能选择一种增值进行打印',
          confirmText: '我知道了',
          showCancel: false,
          confirmColor: '#0659EE',
          success(res) {
            if (res.confirm) {
            } else if (res.cancel) {
            }
          }
        })
        return false
      }
      this.efaceShow = false
      this.nowPrintShow = true
      console.log('9090909-----')
      this.queryUserPrintPrivacySetting()
    },
    clearIncrementPop() {
      if (this.type === 'daishou') {
        this.daishouMoney = ''
      } else if (this.type === 'daofu') {
        this.daofuMoney = ''
      } else if (this.type === 'baojia') {
        this.baojiaMoney = ''
      }
      this.closeIncrementPop()
    },
    closePrintShow() {
      this.setData({
        nowPrintShow: false
      })
    },
    sureIncrementPop() {
      if (this.type === 'daishou') {
        if (parseFloat(this.money) < 1 || parseFloat(this.money) > 10000) {
          uni.showToast({
            title: '代收金额需为1~10000元',
            icon: 'none',
            mask: true
          })
          return
        }
        this.daishouMoney = this.money
      } else if (this.type === 'daofu') {
        if (parseFloat(this.money) < 1 || parseFloat(this.money) > 200) {
          uni.showToast({
            title: '到付金额需为1~200元',
            icon: 'none',
            mask: true
          })
          return
        }
        this.daofuMoney = this.money
      } else if (this.type === 'baojia') {
        if (parseFloat(this.money) < 1 || parseFloat(this.money) > 30000) {
          uni.showToast({
            title: '保价金额需为1~30000元',
            icon: 'none',
            mask: true
          })
          return
        }
        this.baojiaMoney = this.money
      }
      this.closeIncrementPop()
    },
    showPop(type, item) {
      this.type = type
      if (
        !item.power ||
        ((type === 'daishou' || type === 'baojia') && this.daofuMoney) ||
        (type === 'daofu' && (this.daishouMoney || this.baojiaMoney))
      ) {
        return
      }
      this.incrementVisible = true
      if (type === 'daishou') {
        this.money = this.daishouMoney
        this.incrementPlaceholder = '请输入1-10000（仅保留2位小数）'
      } else if (type === 'daofu') {
        this.money = this.daofuMoney
        this.incrementPlaceholder = '请输入1-200（仅保留2位小数）'
      } else if (type === 'baojia') {
        this.money = this.baojiaMoney
        this.incrementPlaceholder = '请输入1-30000之间的整数'
      }
    },
    closeIncrementPop() {
      this.money = ''
      this.incrementVisible = false
    },
    getIncrement(item) {
      if (item.increType === 12 || item.increType === 13 || item.increType === 14) {
        return `${this.incrementList[item.increType]}¥${item.money}`
      }
      return this.incrementList[item.increType]
    },
    radioCourierChange(index) {
      this.daishouMoney = ''
      this.daofuMoney = ''
      this.baojiaMoney = ''
      if (this.selectCourier === index) {
        this.selectCourier = null
      } else {
        this.selectCourier = index
      }
    },
    radioChange(index) {
      console.log('index', index)
      this.daishouMoney = ''
      this.daofuMoney = ''
      this.baojiaMoney = ''
      if (this.selectEface === index) {
        this.selectEface = null
      } else {
        this.selectEface = index
      }
      this.privateList = [
        {
          label: '寄件人电话加密',
          value: 1,
          checked: false
        },
        {
          label: '收件人电话加密',
          value: 2,
          checked: false
        },
        {
          label: '寄件人姓名加密',
          value: 3,
          checked: false
        },
        {
          label: '收件人姓名加密',
          value: 4,
          checked: false
        }
      ]
    },
    incrementPrivatyChange(e, item, index) {
      this.$nextTick(() => {
        this.$set(item, 'checked', e.detail.value)
        this.privateList[index] = item
        // console.log(this.privateList);
      })
    },
    incrementCourierChange(e, item, index) {
      this.$nextTick(() => {
        this.$set(item, 'isSelected', e.detail.value)
        this.courierList[this.selectCourier].segmentInfo.serviceInfos[index] = item
        const selectedService = this.courierList[this.selectCourier].segmentInfo.serviceInfos
          .filter(i => {
            return i.isSelected
          })
          .map(j => j.serviceType)
        // console.log(selectedService)
        if (
          (selectedService.includes(10) && selectedService.includes(11)) ||
          (selectedService.includes(0) && selectedService.includes(11)) ||
          (selectedService.includes(10) && selectedService.includes(0))
        ) {
          uni.showModal({
            title: '提示',
            content: '中通标快，中通好快和中通飞快互斥，只能选择一种增值进行打印',
            confirmText: '我知道了',
            showCancel: false,
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
              } else if (res.cancel) {
              }
            }
          })
        }
      })
    },
    selectTypeChange(e, item, index) {
      this.$nextTick(() => {
        this.$set(item, 'selectType', e.detail.value)
        this.efaceList[this.selectEface] = item
        // console.log(this.efaceList[this.selectEface])
      })
    },
    incrementChange(e, item, index) {
      this.$nextTick(() => {
        this.$set(item, 'isSelected', e.detail.value)
        const objs = this.efaceList[this.selectEface] || {}
        objs.segmentInfo.serviceInfos[index] = item
        // console.log(this.efaceList[this.selectEface].segmentInfo.serviceInfos)
        const selectedService = objs.segmentInfo.serviceInfos
          .filter(i => {
            return i.isSelected
          })
          .map(j => j.serviceType)
        // console.log(selectedService)
        if (
          (selectedService.includes(10) && selectedService.includes(11)) ||
          (selectedService.includes(0) && selectedService.includes(11)) ||
          (selectedService.includes(10) && selectedService.includes(0))
        ) {
          uni.showModal({
            title: '提示',
            content: '中通标快，中通好快和中通飞快互斥，只能选择一种增值进行打印',
            confirmText: '我知道了',
            showCancel: false,
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
              } else if (res.cancel) {
              }
            }
          })
        }
      })
    },
    // 确认提交给供货商
    submitSupplierConfig() {
      if (!this.supplierItem) {
        uni.showToast({
          title: '请选择供货商',
          icon: 'none',
          mask: true
        })
        return
      }
      uni.showLoading()
      sumbitProxyOrder({
        submitOrderRequest: JSON.stringify({
          id: this.list.kdgjOrderId,
          relationId: this.supplierItem.id
        })
      }).then(res => {
        uni.hideLoading()
        if (res.status) {
          this.closeSupplierPopup()
          this.$emit('refresh', {
            detail: ''
          })
          uni.navigateTo({
            url: `/my/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=1&failNum=0`
          })
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      })
    },

    // 提交给供货商
    submitSupplier() {
      this.setData({
        cancel_show: true,
        supplierVisible: true
      })
    },

    // 选择供货商
    selectSupplier() {
      this.$emit('setRefreshFlag', {
        detail: true
      })
      uni.navigateTo({
        url: `/pagesPackage/agentModel/mySupplier/mySupplier`
      })
    },

    // 关闭供货商弹窗
    closeSupplierPopup() {
      this.$emit('setRefreshFlag', {
        detail: false
      })
      this.setData({
        supplierVisible: false
      })
    },

    // 更多
    onMore(e) {
      // console.log(e);
      this.setData({
        cancel_show: false,
        list: e.list,
        current_id: e.ind,
        submit_express: e.submit,
        get_face: e.eface,
        repeat_print: e.repeat,
        canShowFaceBtn: e.canShowFaceBtn
      })
      setTimeout(() => {
        this.setData({
          animation_cancel: true
        })
      }, 100)
    },

    // 取消
    onClose() {
      this.setData({
        animation_cancel: false,
        animation_submit: false,
        animation_get: false,
        animation_printer: false
      })
      setTimeout(() => {
        this.setData({
          cancel_show: true
        })
      }, 300)
    },

    // 取消订单
    onDelete() {
      const that = this
      const ids = [this.list.kdgjOrderId]
      uni.showModal({
        title: '提示',
        content: '是否确认删除该订单?',
        async success(res) {
          if (res.confirm) {
            try {
              const res = await storeOrderDeleteApi({
                kdgjOrderIdList: ids
              })

              if (res.status) {
                uni.showToast({
                  title: '删除成功'
                })
                that.onClose()
                setTimeout(() => {
                  that.$emit('refresh', {
                    detail: ''
                  })
                }, 300)
                return
              }

              uni.showToast({
                title: res.message,
                icon: 'none',
                mask: true
              })
            } catch (e) {
              console.warn('删除异常：', e)
            }
          }
        }
      })
    },

    // 打开快递员选择
    openCourier() {
      this.daofuMoney = ''
      this.baojiaMoney = ''
      this.daishouMoney = ''
      this.setData({
        courierVisible: true
      })
    },

    // 关闭快递员选择
    closeCourier() {
      this.setData({
        cancel_show: true,
        courierVisible: false
      })
    },

    // 撤回订单
    cancelProxyOrder() {
      const that = this
      uni.showModal({
        title: '提示',
        content: `确定要撤回吗？订单撤回后供
货商将不可以再打印`,
        cancelText: '取消',
        confirmText: '撤回订单',
        cancelColor: '#333333',
        confirmColor: '#0659EE',
        success(res) {
          if (res.confirm) {
            cancelProxyOrder({
              // orderNo: that.list.id
              cancelOrderRequest: JSON.stringify({
                id: that.list.kdgjOrderId,
                reason: '买家取消订单了'
              })
            }).then(res => {
              if (res.status) {
                that.setData({
                  cancel_show: true
                })
                uni.showToast({
                  title: '撤回代理订单成功!',
                  icon: 'none',
                  mask: true
                })
                setTimeout(() => {
                  that.$emit('refresh', {
                    detail: ''
                  })
                }, 300)
              } else {
                uni.showToast({
                  title: res.message,
                  icon: 'none',
                  mask: true
                })
              }
            })
          } else if (res.cancel) {
          }
        }
      })
    },

    // 选择快递员并提交
    async onSelectedCourierlist(item) {
      if (this.noClick) {
        this.noClick = false
        setTimeout(() => {
          this.noClick = true
        }, 2000)
      } else {
        return false
      }
      this.closeCourier()
      const that = this
      try {
        const list = this.list
        const courierConfig = this.courierList[this.selectCourier]
        // const appreciationList = this.courierList[this.selectCourier].segmentInfo.serviceInfos.filter(item => {
        // 	return item.isSelected;
        // });
        const appreciationList = []
        const serviceInfos = this.courierList[this.selectCourier].segmentInfo
          ? this.courierList[this.selectCourier].segmentInfo.serviceInfos || []
          : []
        serviceInfos.forEach(item => {
          if (item.serviceType === 12 && this.daishouMoney) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              apperciationParmValue: this.daishouMoney,
              apperciationParmType: null
            })
          } else if (item.serviceType === 13 && this.daofuMoney) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              apperciationParmValue: this.daofuMoney,
              apperciationParmType: null
            })
          } else if (item.serviceType === 14 && this.baojiaMoney) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              apperciationParmValue: this.baojiaMoney,
              apperciationParmType: null
            })
          } else if (item.isSelected) {
            appreciationList.push({
              serviceCode: item.serviceCode,
              serviceName: item.serviceName,
              serviceType: item.serviceType,
              apperciationParmValue: null,
              apperciationParmType: null
            })
          }
        })
        const arr = [
          {
            orderNumber: list.tid,
            payType: courierConfig.payType ? courierConfig.payType.toString() : '3',
            empCode: courierConfig.staffCode,
            staffName: courierConfig.staffName,
            appreciationParmInfos: appreciationList,
            status: '0'
          }
        ]
        if (courierConfig.platStatus !== '0' && courierConfig.platStatus !== '1') {
          uni.showLoading()
          const res = await zztOrderNumberBat({
            orders: JSON.stringify({
              orderNumbersVO: arr
            }),
            version: '4'
          })
          uni.hideLoading()
          if (res.status) {
            this.onClose() // 刷新页面
            let errMessage = `订单提交成功${res.result.successCount}条，失败${res.result.failCount}条`
            const params = {
              title: '提示',
              content: errMessage,
              showCancel: false,
              confirmColor: '#0659EE',
              success: res => {
                if (res.confirm) {
                } else if (res.cancel) {
                }
              }
            }

            if (Number(res.result.successCount) === 0) {
              if (res.result.failList[0].message.indexOf('面单余额已用完') === -1) {
                errMessage += `\n原因:${res.result.failList[0].message}`
              } else {
                errMessage = res.result.failList[0].message
                params.cancelText = '拨打电话'
                params.cancelColor = '#333333'
                params.confirmText = '查看订单'
                params.confirmColor = '#0659EE'
                params.showCancel = true
                params.success = modalRes => {
                  if (modalRes.confirm) {
                    this.$emit('refresh', {
                      detail: {
                        refresh_current_page: true,
                        submitted: true
                      }
                    })
                  } else if (modalRes.cancel) {
                    uni.makePhoneCall({
                      phoneNumber: res.result.failList[0].staffMobile
                    })
                  }
                }
              }

              params.content = errMessage
              uni.showModal(params)
            } else {
              // 提交成功落地页
              uni.navigateTo({
                url: `/my/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=${res.result.successCount}&failNum=${res.result.failCount}`
              })
            }
            // this.$emit('refresh', {
            // 	detail: {
            // 		refresh_current_page: true,
            // 		submitted: true
            // 	}
            // }); //提交成功落地页

            // uni.navigateTo({
            // 	url: `/my/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=1&failNum=0`
            // });
          } else {
            if (res.message.indexOf('未实名') > -1) {
              uni.showModal({
                title: '温馨提示',
                content: `您的实名信息已失效，请重新
填写实名信息`,
                cancelText: '取消',
                confirmText: '去实名',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success(res) {
                  if (res.confirm) {
                    app.globalData.putPreloadData(
                      'apply',
                      Promise.all([
                        getStaffInfoByCode({
                          request: JSON.stringify({
                            staffCode: courierConfig.staffCode
                          })
                        }),
                        getCustomerUserInfo()
                      ])
                    )
                    app.globalData.query = {}
                    uni.navigateTo({
                      url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${courierConfig.staffCode}&from=realName`
                    })
                  } else if (res.cancel) {
                  }
                }
              })
              return
            }

            uni.showModal({
              title: '提示',
              content: res.message,
              cancelText: '拨打电话',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success: modalRes => {
                if (modalRes.confirm) {
                  //
                } else if (modalRes.cancel) {
                  uni.makePhoneCall({
                    phoneNumber: res.result
                  })
                }
              }
            })
          }
        } else {
          uni.showModal({
            title: '提示',
            content: '选择的订单已经提交给业务员',
            showCancel: false
          })
        }

        this.onClose()
      } catch (e) {
        console.warn('提交给快递员', e)
      }
    },

    // 提交给快递员
    onSubmitToExpressor(e) {
      this.onClose()
      this.$emit('print', {
        data: [this.list],
        isRepeat: false,
        isGetMail: false,
        isBatchPrint: false,
        isCourier: true
      })
      // if (e.list) {
      //   this.setData({
      //     list: e.list
      //   })
      // }
      //
      // var that = this
      // this.courierList = []
      // try {
      //   const res = await getUserElectrialInfoMini({
      //     callChannel: 'miniApp'
      //   })
      //
      //   if (res.status) {
      //     if (res.result.customerProtocolInfos.length === 0) {
      //       uni.showModal({
      //         title: '提示',
      //         content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
      //         confirmText: '操作指南',
      //         confirmColor: '#0659EE',
      //
      //         success(res) {
      //           if (res.confirm) {
      //             that.onClose()
      //             uni.navigateTo({
      //               url: '/pages/index/page/banner/banner'
      //             })
      //           } else if (res.cancel) {
      //             that.onClose()
      //           }
      //         }
      //       })
      //       return false
      //     }
      //     if (res.result.customerProtocolInfos.length === 1 && res.result.customerProtocolInfos[0].shareFlag) {
      //       uni.showModal({
      //         title: '提示',
      //         content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
      //         confirmText: '操作指南',
      //         confirmColor: '#0659EE',
      //
      //         success(res) {
      //           if (res.confirm) {
      //             that.onClose()
      //             uni.navigateTo({
      //               url: '/pages/index/page/banner/banner'
      //             })
      //           } else if (res.cancel) {
      //             that.onClose()
      //           }
      //         }
      //       })
      //       return false
      //     }
      //     if (res.result.customerProtocolInfos.length >= 1) {
      //       if (res.result.customerProtocolInfos[0].status === 0) {
      //         uni.showModal({
      //           title: '提示',
      //           content: '你发起与快递员协议申请正处于审核状态，无法进行【提交给快递员】设置。是否去提醒快递员审核？',
      //           confirmText: '去提醒',
      //           confirmColor: '#0659EE',
      //
      //           success(res) {
      //             if (res.confirm) {
      //               that.onClose()
      //               uni.navigateTo({
      //                 url: '/pagesPackage/staffList/staffList'
      //               })
      //             } else if (res.cancel) {
      //               that.onClose()
      //             }
      //           }
      //         })
      //         return false
      //       }
      //       if (res.result.customerProtocolInfos[0].status === 2 || res.result.customerProtocolInfos[0].status === 3) {
      //         uni.showModal({
      //           title: '提示',
      //           content:
      //             '你发起与快递员协议申请审核未通过/已终止合作，无法进行【提交给快递员】设置。是否去去查看申请详情？',
      //           confirmText: '去查看',
      //           confirmColor: '#0659EE',
      //
      //           success(res) {
      //             if (res.confirm) {
      //               that.onClose()
      //               uni.navigateTo({
      //                 url: '/pagesPackage/staffList/staffList'
      //               })
      //             } else if (res.cancel) {
      //               that.onClose()
      //             }
      //           }
      //         })
      //         return false
      //       }
      //
      //       // const courierlist = [];
      //       // res.result.map((item, index) => {
      //       // 	if (item.status === 1) {
      //       // 		courierlist.push(item);
      //       // 	}
      //       // });
      //       this.setData({
      //         courierList: res.result.customerProtocolInfos.filter(i => {
      //           return !(i && i.shareFlag)
      //         })
      //       })
      //       this.setData({
      //         cancel_show: false,
      //         animation_cancel: false,
      //         courierVisible: true
      //       })
      //
      //       return true
      //     }
      //   }
      // } catch (e) {
      //   console.warn('获取快递员列表', e)
      // }
    },

    onGetBillCode() {
      this.onClose()
      this.$emit('print', {
        data: [this.list],
        isRepeat: false,
        isGetMail: true,
        isCourier: false,
        isBatchPrint: false
      })
      // this.onGetFaceList({
      //   print_select_eface: false
      // })
    },

    // 获取电子面单
    async onGetFaceList(e) {
      console.log('执行获取面单逻辑', e)
      this.daishouMoney = ''
      this.baojiaMoney = ''
      this.daofuMoney = ''
      this.efaceList = []
      if (e.data) {
        this.list = { ...e.data[0] }
        console.log(this.list)
        this.$forceUpdate()
      }
      const ids = [this.list.kdgjOrderId]
      let resCheck = {}
      if (this.list.plateFormId !== 'TaoBao') {
        resCheck = await checkPrintOrderMini({
          orderList: JSON.stringify(ids)
        })
        if (resCheck.status) {
        } else {
          uni.showModal({
            title: '提示',
            content: resCheck.message,
            showCancel: false,
            cancelColor: '#333333',
            confirmColor: '#0659EE'
          })
          return
        }
      }

      try {
        // const shareAccount = await queryShareAccount({
        //     shareSheetUseDto: JSON.stringify({
        // 		useUserId: app.globalData.store.getters.userId
        // 	})
        // });
        // let shareFaceList = [];
        // if (shareAccount.status) {
        //     shareFaceList = shareAccount.result || [];
        // }
        const params = {}
        if (this.list.plateFormId !== 'TaoBao') {
          if (resCheck.result && resCheck.result.eorderType) {
            params.eorderType = resCheck.result.eorderType
          }
          if (resCheck.result && resCheck.result.expressNo) {
            params.expressNo = resCheck.result.expressNo
          }
        } else {
          params.platformId = this.list.plateFormId
        }
        console.log('this.list', this.list)
        const platformIdList = [this.list.plateFormId]
        params.platformIdList = JSON.stringify(platformIdList)
        const res = await getUserElectrialInfoMini({
          callChannel: 'miniApp',
          ...params
        })

        if (res.status) {
          // const shareFace =  shareFaceList.filter(item => { return item.sheetType === 1}).map(i => {
          // 	return {...i, type: 'puShare'}
          // })
          // const courierShare =  shareFaceList.filter(item => { return item.sheetType !== 1}).map(i => {
          // 	return {...i, type: 'xieShare'}
          // })
          const offlineSheetInfoList = res.result.offlineSheetInfoList.map(item => {
            return { ...item, type: 'pu' }
          })
          const customerProtocolInfos = res.result.customerProtocolInfos.map(item => {
            return { ...item, type: 'xie' }
          })
          const taoBaoSheetInfoResponse = res.result.taoBaoSheetInfoResponse.taoBaoSheetInfo4PrintVOS.map(item => {
            return { ...item, type: 'cainiao' }
          })
          const efaceList = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse]
          // this.courierList = [...res.result.customerProtocolInfos];
          if (efaceList.length === 0) {
            uni.showModal({
              title: '提示',
              content: '您还没有可以使用的中通快递电子面单账号，请先设置电子面单账号',
              confirmText: '新增网点',
              cancelText: '添快递员',
              cancelColor: '#333333',
              confirmColor: '#0659EE',

              success(res) {
                if (res.confirm) {
                  uni.navigateTo({
                    url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
                  })
                } else if (res.cancel) {
                  uni.navigateTo({
                    url: `/pagesPackage/staffList/staffList`
                  })
                }
              }
            })
            return false
          }
          this.print_select_eface = e.print_select_eface ? e.print_select_eface : false
          this.efaceList = efaceList
          this.efaceShow = true
          this.cancel_show = true
        } else {
          uni.showToast({
            title: res.message,
            icon: 'none',
            mask: true
          })
        }
      } catch (e) {
        console.warn('获取面单', e)
      }

      this.queryUserPrintPrivacySetting()
    },

    // 判断用户选中的模板是不是星联模板并且该电子面单是非普通电子面单
    templateNotMatchElectorinc(elecOrder) {
      const notMatch = checkStarTemplateAndUnNormalElectornic(elecOrder)

      if (notMatch) {
        uni.showToast({
          title: '非普通电子面无法使用星联模板，请更换打印模板',
          icon: 'none',
          duration: 4000
        }) //
      }

      console.log(notMatch)
      return notMatch
    },

    // 再寄一单
    onResend(e) {
      uni.navigateTo({
        url: `/pagesPackage/newOrder/newOrder?info=${JSON.stringify({ id: this.list.kdgjOrderId, ...this.list })}`
      })
      this.setData({
        animation_cancel: false,
        cancel_show: true
      })
    },
    handlePrintOrder() {
      // console.log(this.efaceList);
      // console.log(this.selectEface);
      // console.log(this.privateList);
      if (this.noClick) {
        this.noClick = false
        setTimeout(() => {
          this.noClick = true
        }, 2000)
      } else {
        return false
      }
      if (!app.globalData.store.getters.userLastPrinter || !app.globalData.store.getters.connectedPrinter) {
        uni.showModal({
          title: '提示',
          content: '请连接打印机后再打印',
          showCancel: false
        })
        return false
      }
      this.nowPrintShow = false
      this.$emit('print', {
        detail: {
          efaceList: this.efaceList,
          selectEface: this.selectEface,
          privateList: this.privateList,
          daishouMoney: this.daishouMoney,
          baojiaMoney: this.baojiaMoney,
          daofuMoney: this.daofuMoney
        }
      })
      this.setOrUpdateUserPrintPrivacySetting()
    },
    // 原单重打
    onRepeat(e) {
      console.log('onRepeat==========', this.list)
      this.onClose()
      this.$emit('print', {
        data: [this.list],
        isRepeat: true,
        isGetMail: false,
        isBatchPrint: false
      })
      // if (e && e.repeat) {
      //   this.repeat_print = e.repeat
      // }
      // if (e && e.list) {
      //   this.list = e.list[0]
      // }
      // this.animation_cancel = false
      // this.cancel_show = true
      // this.nowPrintShow = true
      // this.$emit('repeat', {
      //     detail: {
      //         currentId: this.current_id
      //     }
      // });
      // this.setData({
      //     animation_cancel: false,
      //     cancel_show: true
      // });
      // this.queryUserPrintPrivacySetting()
    },

    // 电子面单列表选择
    onGetFace(item) {
      // 电子面单数据对象
      console.log('用户选中的电子面单： ', item) // 关闭弹窗

      this.onClose()

      if (this.print_select_eface) {
        console.log(item)
        this.storageAccount(item)
        this.triggerPrint()
      } else {
        // 根据电子面单号获取关联的运单号
        this.getBillCode(item)
      }
    },

    triggerPrint() {
      console.log('执行触发打印事件逻辑') // 如果打印机已经连接，标识有正在打印的单。

      if (app.globalData.store.getters.connectedPrinter) {
        console.log('触发打印')
        app.globalData.startPrinting = true
      }
    },

    // 获取运单号
    async getBillCode(item) {
      try {
        const list = this.list
        const request = JSON.stringify({
          orderCode: list.tid,
          electronicAccount: item.electronicAccount || item.shareSheetAccount,
          electronicType: `${item.electronicType}` || `${item.sheetType}`,
          expressCode: item.expressCode,
          exressName: item.electronicName,
          shareId: item.id || null,
          version:
            app.globalData.store.getters.grayMap && app.globalData.store.getters.grayMap.miniElectronic ? '3' : '2'
        })
        const res = await getMailNo({
          request
        })

        if (res.status) {
          if (res.result.errorList.length > 0) {
            if (res.result.errorList[0].message.indexOf('未实名') > -1) {
              uni.showModal({
                title: '温馨提示',
                content: `您的实名信息已失效，请重新
						填写实名信息`,
                cancelText: '取消',
                confirmText: '去实名',
                cancelColor: '#333333',
                confirmColor: '#0659EE',
                success(res) {
                  if (res.confirm) {
                    app.globalData.putPreloadData(
                      'apply',
                      Promise.all([
                        getStaffInfoByCode({
                          request: JSON.stringify({
                            staffCode: item.expressCode
                          })
                        }),
                        getCustomerUserInfo()
                      ])
                    )
                    app.globalData.query = {}
                    uni.navigateTo({
                      url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${item.expressCode}&from=realName`
                    })
                  } else if (res.cancel) {
                  }
                }
              })
              return
            }

            uni.showModal({
              title: '提示',
              content: res.result.errorList[0].message,
              showCancel: false
            })
          }
          this.$emit('refresh', {
            detail: ''
          })
        } else {
          if (res.message.indexOf('未实名') > -1) {
            uni.showModal({
              title: '温馨提示',
              content: `您的实名信息已失效，请重新
填写实名信息`,
              cancelText: '取消',
              confirmText: '去实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  app.globalData.putPreloadData(
                    'apply',
                    Promise.all([
                      getStaffInfoByCode({
                        request: JSON.stringify({
                          staffCode: item.expressCode
                        })
                      }),
                      getCustomerUserInfo()
                    ])
                  )
                  app.globalData.query = {}
                  uni.navigateTo({
                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${item.expressCode}&from=realName`
                  })
                } else if (res.cancel) {
                }
              }
            })
            return
          }

          uni.showModal({
            title: '提示',
            content: res.message,
            showCancel: false
          })
        }
      } catch (e) {
        console.warn('选择电子面单账号', e)
      }
    },

    // 存储用户选择的电子面单
    storageAccount(account) {
      uni.setStorageSync('express', {
        expressNo: account.expressCode,
        expressName: account.electronicName,
        shareId: account.id || null,
        offLineSheetId: account.electronicAccount || account.shareSheetAccount,
        channel: account.electronicType === 0 ? 4 : account.electronicType
      })
    },

    // 选择要提交给的快递员
    async onSelected(item) {
      try {
        const list = this.list
        const res = await ZZTOrderNumber({
          orderNumber: list.tid,
          payType: item.payWay,
          empCode: item.staffCode,
          staffName: item.staffName,
          status: 0
        })

        if (res.status) {
          // 刷新页面
          this.$emit('refresh', {
            detail: ''
          })
        } else {
          if (res.message.indexOf('未实名') > -1) {
            uni.showModal({
              title: '温馨提示',
              content: `您的实名信息已失效，请重新
填写实名信息`,
              cancelText: '取消',
              confirmText: '去实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  app.globalData.putPreloadData(
                    'apply',
                    Promise.all([
                      getStaffInfoByCode({
                        request: JSON.stringify({
                          staffCode: item.staffCode
                        })
                      }),
                      getCustomerUserInfo()
                    ])
                  )
                  app.globalData.query = {}
                  uni.navigateTo({
                    url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${item.staffCode}&from=realName`
                  })
                } else if (res.cancel) {
                }
              }
            })
            return
          }

          uni.showModal({
            title: '提示',
            content: res.message,
            showCancel: false
          })
        }
      } catch (e) {
        console.warn('提交给快递员', e)
      }

      this.setData({
        cancel_show: true
      })
      setTimeout(() => {
        this.setData({
          animation_submit: false
        })
      }, 300)
    },

    // 打印机列表
    onPrinter(e) {
      // console.log('@@@@@@', e);
      this.setData({
        print: e.detail.devices,
        canShow: e.detail.canShow,
        cancel_show: false
      })
      setTimeout(() => {
        this.setData({
          animation_printer: true
        })
      }, 300)
    },

    // 选择打印机连接
    onPrinterLink(e) {
      const ds = e.currentTarget && e.currentTarget.dataset.item ? e.currentTarget.dataset.item : e.detail.devices[0]
      const deviceId = ds.deviceId
      // console.log(ds, deviceId, 123213123);

      if (ds.flag == 1 || ds.flag == 2) {
        // 云打印机
        app.globalData.store.dispatch('setState', {
          userLastPrinter: ds,
          connectedPrinter: ds
        })
        uni.setStorageSync('userLastPrinter', ds)
        this.showEfaceList()
      } else {
        // console.log('点击选择蓝牙打印事件');
        ds.characteristic = {
          indicate: null,
          notify: null,
          read: null,
          write: null
        }
        ds.serviceId = null
        ds.name = ds.deviceLabel // 连接蓝牙

        uni.openBluetoothAdapter({
          success: async () => {
            const bleUtil = new BleUtil()
            await bleUtil.closeBL()
            bleUtil
              .createBLEConnection(ds)
              .then(res => {
                // 监听蓝牙连接状态
                uni.onBLEConnectionStateChange(res => {
                  // console.log('蓝牙连接状态变化', res);

                  if (!res.connected) {
                    app.globalData.store.dispatch('setState', {
                      connectedPrinter: null
                    })
                  }
                })
                this.showEfaceList()
              })
              .catch(err => {
                uni.showModal({
                  showCancel: false,
                  title: '连接失败',
                  content: '请检查蓝牙打印设备 ‘是否开启’ 或 ‘是否在通信范围内’ 或 ‘是否有可用的服务’...'
                })
                // console.warn('连接蓝牙失败');
              })
          },
          fail: () => {
            uni.showToast({
              title: '请确保蓝牙打开，重新开始搜索',
              icon: 'none',
              mask: true
            })
          }
        })
      }
    },

    // 显示电子面单列表
    showEfaceList() {
      if (!this.canShow) {
        app.globalData.startPrinting = true
        this.onClose()
        return
      }

      this.setData({
        cancel_show: true
      })
      this.setData({
        animation_printer: false
      })
      this.onGetFaceList({
        print_select_eface: true
      })
    },

    // 编辑快递
    handleEditExpress() {
      uni.navigateTo({
        url: `/pagesPackage/editExpress/editExpress?list=${JSON.stringify(this.list)}`
      })
      this.onClose()
    },

    catchtouchmove() {
      console.log('占位：函数 catchtouchmove 未声明')
    },

    touchmove() {
      console.log('占位：函数 touchmove 未声明')
    },
    blurTooltip() {
      this.efaceList.forEach(element => {
        this.$set(element, 'isShangRight', false)
      })
    },
    shareTips(item) {
      // const that = this
      if (item.isShangRight) {
        item.isShangRight = false
        return
      }
      this.blurTooltip()
      if (!item.shareFlag) {
        return
      }
      uni.showLoading()
      const params = {
        electronicAccount: item.type === 'xie' ? item.staffCode : item.companyId || '',
        expressNo: item.type === 'xie' ? 'ZTO' : item.expressNo || '',
        siteCode: item.type === 'xie' ? null : item.siteCode || '',
        eorderType: item.type === 'xie' ? 4 : item.sheetType,
        vendorCode: item.vendorCode,
        shopId: item.shopCode
      }
      getShareElectronicAccountAmountApi(params)
        .then(res => {
          uni.hideLoading()
          if (res.status && res.result) {
            item.contentRight = res.result.tip || ''
            item.isShangRight = !!item.contentRight
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            })
          }
        })
        .catch(err => {
          uni.hideLoading()
          uni.showToast({
            title: err.message,
            icon: 'none',
            mask: true
          })
        })
    }
  }
}
</script>
<style lang="scss" scoped>
.account-count-wen {
  ::v-deep .zb-tooltip {
    .zb_tooltip__popper {
      width: auto !important;
      font-size: 12px !important;
      width: 170px !important;
      white-space: normal !important;
    }
  }
}
.account-count-img {
  width: 28rpx;
  height: 28rpx;
  margin-left: 8rpx;
  margin-bottom: -2px;
}
.arrow {
  background: #0659ee;
  height: 28rpx;
  line-height: 28rpx;
}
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
.trangle {
  width: 0px;
  height: 0px;
  border-bottom: 24rpx solid #f7fbff;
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
.increment-money-pop {
  background: #ffffff;
  border-radius: 16rpx;
  width: 640rpx;
  position: relative;
  .close-btn {
    position: absolute;
    right: 20rpx;
    top: 37rpx;
    width: 34rpx;
    height: 34rpx;
  }
  .increment-money-header {
    padding-top: 30rpx;
    font-size: 34rpx;
    text-align: center;
    font-weight: 500;
    color: #333333;
  }
  .increment-money-input-volumn {
    padding: 60rpx 48rpx;
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
    .increment-tips {
      font-size: 26rpx;
      font-weight: 400;
      color: #b3b3b3;
      padding-top: 10rpx;
    }
    .increment-money-box {
      position: relative;
      .increment-money-input {
        font-size: 34rpx;
        font-weight: bold;
        height: 80rpx;
        border-radius: 0;
        border-bottom: 1rpx solid rgba(0, 0, 0, 0.1);
        text-align: left;
      }
      .increment-money-unit {
        position: absolute;
        top: 20rpx;
        right: 0;
        font-size: 34rpx;
        font-weight: 400;
        color: #333333;
      }
    }
  }

  .bottom-btn {
    display: flex;
    width: 100%;
    .cancel-btn {
      width: calc(50% - 2rpx);
      font-size: 34rpx;
      font-weight: 500;
      color: #999999;
      text-align: center;
      padding: 30rpx 0;
      border-right: 2rpx solid rgba(0, 0, 0, 0.1);
    }
    .confirm-btn {
      width: 50%;
      font-size: 34rpx;
      font-weight: 500;
      color: #0659ee;
      text-align: center;
      padding: 30rpx 0;
    }
  }
}
.increment-info {
  margin-bottom: 20rpx;
  .label {
    font-size: 28rpx;
    font-weight: 500;
    color: #333333;
    background-color: #ffffff;
    padding: 30rpx;
  }
  .increment-list {
    background: #f7fbff;
    .increment-column {
      padding: 30rpx;
      border-bottom: 1rpx solid #e6e6e6;
      .increment-column-info {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .increment-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
        .increment-column-right {
          font-size: 28rpx;
          font-weight: 400;
          .placeholder {
            color: #b3b3b3;
          }
        }
      }
      .increment-column-tips {
        font-size: 24rpx;
        font-weight: 400;
        color: #f5242d;
      }
    }
  }
}
::v-deep .placeholder32 {
  font-size: 28rpx !important;
  font-weight: normal !important;
  color: #999999 !important;
}
.courierConfig {
  background: #f3f3f3;
  position: relative;
  .bottom-print-btn-box {
    padding: 24rpx 30rpx 50rpx;
    background-color: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    .print-pre-button {
      height: 80rpx;
      width: 330rpx;
      font-size: 34rpx;
      border-radius: 8rpx;
      color: #0659ee;
      border: 1rpx solid #0659ee;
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
        background-color: #f7fbff;
        padding: 20rpx 10rpx 20rpx 30rpx;
        border-bottom: 1rpx solid #e6e6e6;
        .private-info-column-left {
          font-size: 28rpx;
          font-weight: 400;
          color: #333333;
        }
      }
      .private-info-title {
        padding: 30rpx 30rpx 30rpx 30rpx;
        background-color: #ffffff;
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
      background-color: #ffffff;
      border-bottom: 1rpx solid #e6e6e6;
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
    background-color: #ffffff;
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
    padding-bottom: 20rpx;
    .courier-list {
      .increment-info {
        .increment-info-column {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: #f7fbff;
          padding: 20rpx 30rpx;
          border-bottom: 1rpx solid #e6e6e6;
          height: 70rpx;
          .increment-info-column-left {
            font-size: 28rpx;
            font-weight: 400;
            color: #333333;
          }
        }
        .increment-info-title {
          padding: 10rpx 30rpx 30rpx 30rpx;
          background-color: #ffffff;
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
        background-color: #ffffff;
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
              font-size: 28rpx;
              font-weight: 500;
              color: #333333;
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
    background-color: #ffffff;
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
    background-color: #ffffff;
    .close {
      position: absolute;
      top: 30rpx;
      left: 30rpx;
    }
  }
}
/* 取消订单 */
.cancel_box {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  top: 0;
  z-index: 30;
}
.cancel_content {
  background-color: #f3f3f3;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 35;
  box-sizing: border-box;
  transition: all 0.4s;
  transform: translateY(100%);
}
.cancel_content_active {
  transform: translateY(0);
}

.cancel_cont {
  width: 100%;
  margin-bottom: 20rpx;
  background-color: #fff;
  overflow: hidden;
}
.cont_box {
  max-height: 350rpx;
}
.white,
.cont {
  width: 100%;
  height: 110rpx;
  line-height: 110rpx;
  color: #000;
  font-size: 32rpx;
  text-align: center;
}
.cont {
  border-bottom: 1rpx solid #e6e6e6;
}
.cont_title {
  color: #999;
}
.white {
  background-color: #fff;
}
.mask {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 25;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
}

// .PrinterTotol {
// 	width: 90%;
// 	margin: 10px auto;
// 	background-color: #fff;
// 	border-radius: 10px;
// }

// .PrinterTotol text {
// 	display: block;
// 	border-bottom: 1px solid #d9d9d9;
// 	padding: 15px 0;
// 	text-align: center;
// 	font-size: 15px;
// }

// .PrinterTotol text:active {
// 	opacity: 0.7;
// }

// .PrinterTotol text:last-child {
// 	border-bottom: 0px;
// }

.printConfig {
  padding: 10rpx 20rpx;
  background: #fff;
}

.printConfig .title {
  display: flex;
  justify-content: space-between;
  font-size: 32rpx;
  color: #333;
  border-bottom: 2rpx solid #d9d9d9;
  padding: 30rpx 0;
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
  color: #0659ee;
}

.printConfig .submit-btn {
  min-width: 200rpx;
  height: 80rpx;
  background: #0659ee;
  border-radius: 10rpx;
  color: #fff;
  font-size: 32rpx;
  line-height: 36rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10rpx 30rpx;
}
</style>

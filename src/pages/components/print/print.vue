<template>
  <view class="hasTotal" :class="[lists.length > 0 ? 'hasTotal' : '', print && printAll >= 1 ? 'container' : '']">
    <view v-if="yayunAlertText">
      <yayun-alert></yayun-alert>
    </view>
    <!--    <view class="tips" v-else>淘宝与其他订单不能同时展示，请筛选淘宝店铺</view>-->
    <view class="noLoginBox" v-if="isLogin">
      <image src="https://fscdn.zto.com/fs41/M05/80/F9/CgRReWTr_jKAJHb6AAAQuqV2jTM034.png" class="loginBckIco"></image>
      <view class="loginText">请登录后查看订单详情</view>
      <button class="btn240" type="primary" @tap="handleUserAuth">登录</button>
    </view>
    <view class="listCount" v-if="total > 0">共{{ total }}单</view>
    <view class="info" v-for="(item, index) in lists" :key="index">
      <view :class="'send_box ' + (!print ? 'print_send_box' : '')">
        <view class="icon-box1" v-if="print" :data-ind="index" @tap.stop.prevent="onSelect(item, index)">
          <icon class="icon" type="circle" size="18" v-if="!checked[index]"></icon>
          <icon class="icon" type="success" size="18" color="#0f92f4" v-if="checked[index]"></icon>
        </view>

        <!-- 待打印 -->
        <view v-if="print" class="order_time">{{ item.platformOrderDate }}</view>
        <!-- 已打印 -->
        <view v-else class="order_time">打印：{{ item.printDate }} ({{ item.printCounts }} 次)</view>

        <view class="send_name" v-if="item.senderNickName && item.plateFormID !== '淘宝订单'">
          <text>来自：</text>
          <image :src="item.sendHeadPic" class="nickNamePic"></image>
          <text>{{ item.senderNickName }}</text>
        </view>
        <view class="plateFormID" v-if="item.plateFormID !== '线下订单'">{{ item.plateFormID }}</view>
        <!-- <view class='send_name' wx:else>寄：{{item.sendMan}}</view> -->
      </view>
      <view class="express_billcode" v-if="item.billInfo" :data-value="item.billInfo.billCode">
        <view class="express_billcode-left">
          <image :src="expressList[item.billInfo.expressNo || 'ZTO']" class="express-image"></image>
          <text :user-select="true">运单号：{{ item.billInfo.billCode }}</text>
          <text class="copy-img" @tap.stop.prevent="copyValue(item.billInfo.billCode)"></text>
        </view>
        <view class="express_billcode-right" v-if="print">已取号</view>
        <view class="express_billcode-right" v-if="!print && item.blProb === 1">问题件</view>
        <view
          class="express_billcode-right"
          v-if="!print && item.billInfo && item.billInfo.billStatus === 1 && item.orderStatus === 2"
          >待发货</view
        >
        <view
          class="express_billcode-right"
          v-if="!print && item.billInfo && item.billInfo.billStatus === 1 && item.orderStatus === 3"
          >待揽收</view
        >
        <view class="express_billcode-right" v-if="!print && item.billInfo && item.billInfo.billStatus === 2"
          >运输中</view
        >
        <view class="express_billcode-right" v-if="!print && item.billInfo && item.billInfo.billStatus === 3"
          >已签收</view
        >
      </view>
      <view class="content-box" :data-ind="index" @tap.stop.prevent="onDetail">
        <image class="rec_img" src="/static/pages/images/shou.png"></image>
        <view style="padding-left: 20rpx;width: calc(100% - 60rpx);">
          <view class="rec_name">
            <text class="text">{{ !item.receiver.recMan ? '' : item.receiver.recMan }}</text>
            <text>{{
              !item.receiver.recMobile
                ? !item.receiver.recPhone
                  ? ''
                  : item.receiver.recPhone
                : item.receiver.recMobile
            }}</text>
          </view>
          <view class="rec_addr">
            <view
              >{{ item.receiver.recProvince }}-{{ item.receiver.recCity }}-{{ item.receiver.recCounty
              }}{{ item.receiver.recAddress }}</view
            >
          </view>
          <view class="increment-list" v-if="item.billInfo && item.billInfo.billCode">
            <view class="increment-column" v-for="item2 in item.billIncrementInfos" :key="item2.incrementType">{{
              getIncrement(item2)
            }}</view>
          </view>
          <view class="increment-list" v-else>
            <view class="increment-column" v-for="item2 in item.orderIncrementInfos" :key="item2.incrementType">{{
              getIncrement(item2)
            }}</view>
          </view>
        </view>
        <!-- 已打印 -->
        <!-- 				<block v-if="!print">
					<view class="status-box">
						<view class="status" v-if="item.blProb === 1">问题件</view>
						<view class="status1" v-if="item.billStatus === 1 && item.orderStatus === 2">待发货</view>
						<view class="status2" v-if="item.billStatus === 1 && item.orderStatus === 3">待揽收</view>
						<view class="status2" v-if="item.billStatus === 2">运输中</view>
						<view class="status2" v-if="item.billStatus === 3">已签收</view>
					</view>
				</block> -->
      </view>

      <view class="orderItemBottom">
        <view v-if="print || (!print && !(item.platformId === 'miniapp' && item.platStatus === '0'))" class="rec_more">
          <image
            class="rec_more_image"
            v-if="item.platStatus !== '0' && item.platformId !== 'TaoBao'"
            :data-ind="index"
            :data-submit="item.platStatus === '0' || item.platStatus === '1' || item.platStatus === '88'"
            @tap.stop.prevent="onMore"
            src="https://fscdn.zto.com/fs41/M01/12/BF/CgRRbWTsKayAFszYAAABbZqJufE412.png"
          ></image>
        </view>
        <view class="orderItemOperation">
          <button
            class="hobbyOperationBtn"
            v-if="
              print &&
                !item.billCode &&
                canShowFaceBtn &&
                item.platStatus !== '0' &&
                item.platStatus != '1' &&
                item.agentStatus !== 1 &&
                item.agentStatus !== 3 &&
                item.agentStatus !== 10 &&
                item.platformId !== 'TaoBao'
            "
            @tap="showGetEface(item, index)"
          >
            获取面单
          </button>
          <button
            class="hobbyOperationBtn"
            v-else-if="
              print &&
                item.platStatus !== '0' &&
                item.platStatus != '1' &&
                item.agentStatus !== 1 &&
                item.agentStatus !== 3 &&
                item.agentStatus !== 10 &&
                item.platformId !== 'TaoBao'
            "
            @tap="submitCourierPrint(item)"
          >
            提交给快递员
          </button>
          <!-- 待打印 -->
          <view v-if="print && item.platStatus === '0'" class="rec_expressor">已提交给快递员</view>
          <view v-if="print && (item.agentStatus === 1 || item.agentStatus === 3)" class="rec_expressor"
            >已提交给供货商</view
          >
          <view v-if="print && item.agentStatus === 10" class="rec_expressor">{{
            '已被:' + item.proxyName + '撤回'
          }}</view>
          <button
            type="primary"
            v-if="
              print &&
                item.platStatus !== '0' &&
                item.agentStatus !== 1 &&
                item.agentStatus !== 3 &&
                item.agentStatus !== 10
            "
            class="orderOperationBtn"
            :data-ind="index"
            @tap="singlePrint(item, index)"
          >
            直接打印
          </button>
          <button v-if="!print && item.billCode" class="shareButton" open-type="share" :data-text="item">分享</button>
          <view class="look_express" v-if="!print" :data-ind="index" @tap.stop.prevent="onExpress">查看物流</view>
        </view>
      </view>
    </view>
    <view v-if="lists.length !== 0">
      <view class="loadOver" v-if="loadOver">数据已加载完全</view>
      <view class="loadOver" v-if="!loadOver">上拉加载更多...</view>
    </view>

    <view class="btn-bottom" v-if="print && printAll >= 1">
      <view class="all_box">
        <view class="all" @tap="onSelectAll">
          <view class="icon-box2">
            <icon
              class="icon_all"
              type="circle"
              size="18"
              v-if="lists.length == 0 || printAll != lists.length - status"
            ></icon>
            <icon class="icon_all" type="success" size="18" color="#0f92f4" v-else></icon>
          </view>
          <text>全选</text>
        </view>

        <view class="noAll">
          <text class="isAll" v-if="printAll !== 0">({{ printAll }})</text>
        </view>
      </view>

      <view class="hobby">
        <view @tap="openHobby" class="hobbyBox">
          <text>打印设置</text>
          <image class="image" src="/static/pages/images/arrow-top.png"></image>
        </view>
        <!-- <view class="hobbyGuide hobbyBox" bindtap='openHobby' hidden="{{hobbyMaskShow}}">
        <text>打印设置</text>
        <image class='image' src='../../images/arrow-top.png'></image>
      </view> -->
        <!-- <view class="hobbyGuideCon" hidden="{{hobbyMaskShow}}">
        <image src="../../images/hobby-guide.png"></image>
        <text class="hobbyGuideConPrompt">如果你没有打印机，点击偏好设置，可以设置将订单提交给已建立协议关系的快递员打印哦~</text>
        <view class='iKnow' bindtap='closeHobbyGuide'>知道了</view>
        <view class="arrow"></view>
      </view> -->
      </view>

      <view v-if="showSubmitCourier === '1'">
        <button class="btn240" type="default" v-if="!printAll">提交给快递员</button>
        <button class="btn240" type="primary" v-if="printAll" @tap="submitCourierPrint('')">提交给快递员</button>
      </view>

      <view v-if="showSubmitCourier === '0'">
        <button class="btn240" type="default" v-if="!printAll">直接打印</button>
        <button class="btn240" type="primary" v-if="printAll" @tap="handlePrintOrder">直接打印</button>
      </view>

      <view v-if="showSubmitCourier === '3'">
        <button class="btn240" type="default" v-if="!printAll && !isShopVersionOrder">提交给供货商</button>
        <button class="btn240" type="primary" v-if="printAll && !isShopVersionOrder" @tap="handleSupplierPrintOrder">
          提交给供货商
        </button>
      </view>
      <!-- <view class="btnBottomMask" hidden="{{hobbyMaskShow}}"></view> -->
    </view>

    <!-- <view class="bodyMask" hidden="{{hobbyMaskShow}}" wx:if="{{print}}"></view> -->

    <!-- 快递员弹窗 -->
    <!--        <van-popup :show="courierVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeCourier" @click-overlay="closeCourier">
            <view class="PrinterTotol">
                <text :data-item="item" @tap.stop.prevent="onSelectedCourierlist" v-for="(item, index) in courierlist" :key="index">{{ item.staffName }}</text>
            </view>
            <view class="PrinterTotol">
                <text @tap.stop.prevent="closeCourier">取消</text>
            </view>
        </van-popup> -->
    <!-- 单号源说明弹窗 -->
    <van-popup
      borderStyle="border-radius: 22rpx 22rpx 0 0"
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
    <!-- 电子面单弹框 -->
    <van-popup
      borderStyle="border-radius: 22rpx 22rpx 0 0"
      :show="efaceShow"
      position="bottom"
      @close="closeEfaceShow"
      @touchmove.native.stop.prevent="catchtouchmove"
      custom-class="explain-popup-root"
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
                          <text class="eface-name" v-if="item.type === 'pu' || item.type === 'cainiao'"
                            >{{ item.expressName }}<text v-if="item.siteName">-{{ item.siteName }}</text></text
                          >
                          <text class="eface-name" v-if="item.type === 'xie'"
                            >{{ item.staffName }}<text v-if="item.staffSitename">-{{ item.staffSitename }}</text></text
                          >
                          <image class="share-image" v-if="item.shareFlag" src="/static/images/xiang@2x.png"></image>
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
                        <view class="courier-id" v-if="item.type === 'pu'">{{ item.companyId }}</view>
                        <view class="courier-id" v-else-if="item.type === 'xie'">{{ item.staffCode }}</view>
                        <view class="courier-id" v-else-if="item.type === 'cainiao'">{{ item.shopName }}</view>
                        <view class="eface-money" v-if="item.shareFrom === 2">无限额</view>
                        <view class="eface-money" v-else-if="item.shareFrom !== 2 && item.type === 'cainiao'"
                          >余额：{{
                            item.segmentInfo.sheetAmount === null || item.segmentInfo.sheetAmount === undefined
                              ? '-'
                              : item.segmentInfo.sheetAmount
                          }}</view
                        >
                        <view class="eface-money" v-else-if="item.shareFrom !== 2 && item.type === 'pu'"
                          >余额：
                          {{
                            item.electronicCount === null || item.electronicCount === undefined
                              ? '-'
                              : item.electronicCount
                          }}
                        </view>
                        <view class="eface-money" v-else-if="item.shareFrom !== 2 && item.type === 'xie'"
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
                        style="transform:scale(0.8)"
                        color="#0659EE"
                        :value="index"
                        :checked="index === selectEface"
                      />
                    </view>
                  </view>
                  <view class="increment-info" v-if="index === selectEface && item.expressNo === 'SF'">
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
                    class="increment-info"
                    v-if="
                      index === selectEface &&
                        item &&
                        item.segmentInfo &&
                        item.segmentInfo.serviceInfos &&
                        item.segmentInfo.serviceInfos.length > 0
                    "
                  >
                    <view class="increment-info-title">增值服务<view class="trangle"></view> </view>
                    <view class="increment-list" v-if="isPlateForm">
                      <view v-for="(item3, index3) in item.segmentInfo.serviceInfos" :key="index3">
                        <view
                          class="increment-column"
                          v-if="item3.serviceType === 12"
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
                          <view class="increment-column-tips" v-if="daofuMoney">代收货款与到付不能同时存在</view>
                        </view>
                        <view
                          class="increment-column"
                          v-if="item3.serviceType === 13"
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
                          <view class="increment-column-tips" v-if="daishouMoney || baojiaMoney"
                            >到付与代收货款、保价不能同时存在</view
                          >
                        </view>
                        <view
                          class="increment-column"
                          v-if="item3.serviceType === 14"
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
                          <view class="increment-column-tips" v-if="daofuMoney">保价与到付不能同时存在</view>
                        </view>
                      </view>
                    </view>
                    <view
                      class="increment-info-column"
                      v-if="
                        item2.serviceType === 10 ||
                          item2.serviceType === 11 ||
                          item2.serviceType === 0 ||
                          item2.serviceType === 15 ||
                          item2.serviceType === 26
                      "
                      v-for="(item2, index2) in item.segmentInfo.serviceInfos"
                      :key="index2"
                    >
                      <view class="increment-info-column-left">{{ item2.serviceName }}</view>
                      <view class="no-permission-text" v-if="!item2.power">无权限</view>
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
        <!--        ****************************************************************************-->
        <view class="bottom-btn-box">
          <button v-if="getEface" class="next-button" type="primary" @tap="submitGetEface">确认</button>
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
              class="increment-money-input"
              placeholder-class="placeholder32"
              type="digit"
              v-model.trim="money"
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
            class="cancel-btn"
            v-if="
              (type === 'daishou' && daishouMoney) ||
                (type === 'baojia' && baojiaMoney) ||
                (type === 'daofu' && daofuMoney)
            "
            @tap="clearIncrementPop"
          >
            {{ type === 'daishou' ? '取消代收' : type === 'baojia' ? '取消保价' : type === 'daofu' ? '取消到付' : '' }}
          </view>
          <view class="cancel-btn" v-else @tap="closeIncrementPop">取消</view>
          <view class="confirm-btn" @tap="sureIncrementPop">确认</view>
        </view>
      </view>
    </van-popup>
    <!-- 打印确认弹框 -->
    <van-popup
      borderStyle="border-radius: 22rpx 22rpx 0 0"
      :show="nowPrintShow"
      position="bottom"
      @close="closePrintShow"
      @touchmove.native.stop.prevent="catchtouchmove"
      custom-class="explain-popup-root"
    >
      <view class="courierConfig">
        <scroll-view scroll-y="true" style="max-height: 100vh">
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
                <view class="print-name" v-if="!state.userLastPrinter">快去设置您的打印设备吧</view>
                <view class="print-name" v-else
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
              <view class="print-column-left">
                <view class="print-name">选择打印模板</view>
              </view>
              <view class="print-column-right">
                <view>{{ state.printTemplate ? state.printTemplate.sheetModeChinese : '76*130 一联单' }}</view>
                <uni-icons type="right" color="#999999" size="15"></uni-icons>
              </view>
            </view>
            <view class="private-info">
              <view class="private-info-title">隐私服务<view class="trangle"></view> </view>
              <view class="private-info-column" v-for="(item, index) in privateList" :key="index">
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
            <button class="print-pre-button" type="default" plain="true" @tap="goPreview">上一步</button>
            <button class="print-button" type="primary" @tap="handleBatchPrintOrder">立即打印</button>
          </view>
        </scroll-view>
      </view>
    </van-popup>
    <!-- 提交给快递员打印弹窗 -->
    <van-popup
      borderStyle="border-radius: 22rpx 22rpx 0 0"
      :show="courierVisible"
      position="bottom"
      @close="closeCourier"
      @touchmove.native.stop.prevent="catchtouchmove"
      custom-class="explain-popup-root"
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
                    class="increment-info"
                    v-if="
                      index === selectCourier &&
                        item &&
                        item.segmentInfo &&
                        item.segmentInfo.serviceInfos &&
                        item.segmentInfo.serviceInfos.length > 0
                    "
                  >
                    <view class="increment-info-title">增值服务<view class="trangle"></view> </view>
                    <view class="increment-list" v-if="isPlateForm">
                      <view v-for="(item3, index3) in item.segmentInfo.serviceInfos" :key="index3">
                        <view
                          class="increment-column"
                          v-if="item3.serviceType === 12"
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
                          <view class="increment-column-tips" v-if="daofuMoney">代收货款与到付不能同时存在</view>
                        </view>
                        <view
                          class="increment-column"
                          v-if="item3.serviceType === 13"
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
                          <view class="increment-column-tips" v-if="daishouMoney || baojiaMoney"
                            >到付与代收货款、保价不能同时存在</view
                          >
                        </view>
                        <view
                          class="increment-column"
                          v-if="item3.serviceType === 14"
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
                          <view class="increment-column-tips" v-if="daofuMoney">保价与到付不能同时存在</view>
                        </view>
                      </view>
                    </view>
                    <view
                      class="increment-info-column"
                      v-if="
                        item2.serviceType === 10 ||
                          item2.serviceType === 11 ||
                          item2.serviceType === 0 ||
                          item2.serviceType === 15
                      "
                      v-for="(item2, index2) in item.segmentInfo.serviceInfos"
                      :key="index2"
                    >
                      <view class="increment-info-column-left">{{ item2.serviceName }}</view>
                      <view class="no-permission-text" v-if="!item2.power">无权限</view>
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
          ><button class="bottom-button" type="primary" @tap="isSelectSubmitCourier">确认</button></view
        >
      </view>
    </van-popup>

    <!-- 偏好设置弹窗 -->
    <van-popup
      :show="hobbyVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeHobby"
      @click-overlay="closeHobby"
    >
      <view class="PrinterTotol">
        <text class="PrinterTotolText" @tap="directPrint">直接打印</text>
        <text class="PrinterTotolText" @tap="submitToCourier">提交给快递员</text>
        <text class="PrinterTotolText" v-if="!isShopVersionOrder" @tap="submitSupplierHobbySet">提交给供货商</text>
      </view>
      <view class="PrinterTotol"><text class="PrinterTotolText" @tap.stop.prevent="closeHobby">取消</text></view>
    </van-popup>

    <!-- 授权弹窗 -->
    <van-popup
      :show="authVisible"
      custom-class="popup"
      position="bottom"
      @touchmove.native.stop.prevent="touchmove"
      @close="closeAuthPopup"
      @click-overlay="closeAuthPopup"
    >
      <view class="authPrinterTotol">
        <view class="closePopup" @tap="closeAuthPopup">x</view>
        <view class="authText">欢迎使用中通快递管家</view>
        <button class="authWxLogin" open-type="getUserInfo" @getuserinfo="getUserInfo" lang="zh_CN">
          <image src="/static/images/wxIco.png" class="wxIco"></image>
          <view>微信授权</view>
        </button>
      </view>
    </van-popup>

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
  </view>
</template>

<script>
import iIcon from '@/components/icon/index'
import yayunAlert from '@/components/yayunAlert/yayunAlert'
import vanPopup from '@/components/popup/index'
import { safeStateMixin } from '@/utils/mixins/safeStateMixin'
const utils = require('@/utils/util')

import {
  zztOrderNumberBat,
  getMailNo,
  wxGetUserInfo,
  login,
  sumbitProxyOrder,
  getStaffInfoByCode,
  wxLogin
} from '@/utils/service'
import { selectOrderList, checkPrintOrderMini, getUserElectrialInfoMini } from '@/api/print/print'
import { pageAddress } from '@/api/address'
import { getPropertiesFromApollo, getCustomerUserInfo } from '@/api/userInfo'

import { queryStoreOrderMiniListApi, storeOrderDeleteApi, getBillCodeAheadApi } from '@/api/shortVersion'
import { getShareElectronicAccountAmountApi } from '@/api/sheetListManage/index'
import printOrder from '@/service/print'
const helpUrl =
  'https://mp.weixin.qq.com/s?__biz=MzI4NTkzODEzMQ==&mid=2247485002&idx=1&sn=2bd10ed6bdda6f28a490b09bfa374281&chksm=ebe5def6dc9257e0f626008c2df7050e6f1c98b0659b63daeb7d3e679d76d8cfecc83a8ed7d5&token=1185554619&lang=zh_CN#rd'
const app = getApp()
export default {
  components: {
    iIcon,
    vanPopup,
    yayunAlert
  },
  mixins: [safeStateMixin, printOrder],
  data() {
    return {
      isShopVersionOrder: false,
      empty: 'https://fscdn.zto.com/fs1/M03/F8/64/wKhBFV3TgvWAfBTQAAA_DHcZ_gU690.png',
      printImg: '/static/pages/images/print.png',
      time: '/static/pages/images/time.png',
      circle: '/static/pages/components/images/info_circle.png',
      isTime: false,
      isPrint: false,
      lists: [],

      //  未打印列表与已打印待发货列表
      status: 0,

      value: '',
      currentPage: 1,

      //当前页
      currentTotal: -1,

      //已展示信息数
      total: 0,

      // 列表的总数
      pageSize: 10,

      //每页显示信息数
      beforeDate: '',

      //查询起始时间
      afterDate: '',

      //查询结束时间
      shopName: [],

      //选择查询的店铺
      shopId: [],

      //选择查询的店铺ID
      shopList: [],
      platformId: '',
      shopIdList: [],
      orderIds: [],

      //选中的要打印订单id
      loadOver: false,

      //判断数据是否加载完全
      length: 0,

      // 已打印中待发货个数
      printAll: 0,

      checked: [],

      // 存储被选中的项true:选中，false:没选中
      isSelect: false,

      //  点击“选择”时，只有本次执行完才能进行下次点击操作
      cancel_show: true,

      current_id: -1,
      express_print: false,
      submit_express: false,
      loadOver: false,
      orderList: true,
      hobbyVisible: false,

      // 偏好设置弹窗开关
      courierVisible: false,

      // 快递员选择的弹窗开关
      authVisible: false,

      isDirectSubmitCourier: false,
      courierIndex: null,
      supplierVisible: false,

      // 供货商弹窗状态控制
      proxyStatus: '',

      // 关联信息
      orderFromOptions: [
        {
          value: 'TaoBao',
          label: '淘宝'
        },
        {
          value: 'Jd',
          label: '京东'
        },
        {
          value: 'Pdd',
          label: '拼多多'
        },
        {
          value: 'Vdian',
          label: '微店'
        },
        {
          value: 'YouZan',
          label: '有赞'
        },
        {
          value: 'JuanPi',
          label: '卷皮'
        },
        {
          value: 'BeiBei',
          label: '贝贝网'
        },
        {
          value: 'MoGuJie',
          label: '蘑菇街'
        },
        {
          value: 'MeiLiShuo',
          label: '美丽说'
        },
        {
          value: 'Zhe800',
          label: '折800'
        },
        {
          value: 'YouLiang',
          label: '有量'
        },
        {
          value: 'Yhd',
          label: '一号店'
        },
        {
          value: 'Gome',
          label: '国美在线'
        },
        {
          value: 'KuaiShou',
          label: '快手'
        },
        {
          value: 'DangDang',
          label: '当当网'
        },
        {
          value: 'LocalOffline',
          label: '线下'
        }
      ],

      id: '',
      efaceList: [],
      courierList: [],
      efaceShow: false,
      nowPrintShow: false,
      supplierVisible: false,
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
        1: '代收',
        3: '到付',
        6: '保价'
      },
      incrementList2: {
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
        14: '保价',
        15: '签单返还',
        26: '密钥签收'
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
      selectIndex: '',
      canShowFaceBtn: true,
      efaceTipsVisible: false,
      noClick: true,
      expressList: {
        ZTO: '/static/images/com/icon_zt@2x.png',
        YD: '/static/images/com/icon_yd@2x.png',
        YUNDA: '/static/images/com/icon_yd@2x.png',
        ST: '/static/images/com/icon_st@2x.png',
        STO: '/static/images/com/icon_st@2x.png',
        SF: '/static/images/com/icon_sf@2x.png',
        ZJS: '/static/images/com/icon_zjs@2x.png',
        BEST: '/static/images/com/icon_bsht@2x.png',
        HTKY: '/static/images/com/icon_bsht@2x.png',
        EMS: '/static/images/com/icon_ems@2x.png',
        YT: '/static/images/com/icon_yt@2x.png',
        YTO: '/static/images/com/icon_yt@2x.png',
        JD: 'https://fscdn.zto.com/fs21/M00/FF/5C/CgRRhWO-bPqAM8lIAAA4iD78zQM133.png',
        JT: 'https://fscdn.zto.com/fs21/M02/FF/5C/CgRRhWO-bPKAZ6F7AAAXIqFXmCI936.png',
        TT: 'https://fscdn.zto.com/fs21/M01/C4/10/CgRRhGO-bRaAbnHVAAAgxfKqVlE810.png',
        DBWL: 'https://fscdn.zto.com/fs21/M00/C4/17/CgRRhGO-bpuAQjxeAAAfgT7jrw8553.png',
        DNWL: 'https://fscdn.zto.com/fs21/M01/FF/5B/CgRRhWO-bL-AD1DKAAAgvRNSlWs150.png',
        FWSY: 'https://fscdn.zto.com/fs21/M02/C4/18/CgRRhGO-bumAG9O9AAAo1cDZT6w722.png',
        KYSY: 'https://fscdn.zto.com/fs21/M00/C4/10/CgRRhGO-bQCAAqhbAAAz-48-E6w987.png',
        SNWL: 'https://fscdn.zto.com/fs41/M06/2C/71/CgRReWO-bQ6AerChAAAqwCsYM2c266.png',
        SURE: 'https://fscdn.zto.com/fs41/M0A/2C/67/CgRReWO-bQSAG0IKAAAooaN9ib8531.png',
        XFWL: 'https://fscdn.zto.com/fs21/M02/C4/10/CgRRhGO-bR6AasP6AAAiXduF6Sw366.png',
        YCKY: 'https://fscdn.zto.com/fs41/M05/2C/84/CgRReWO-bSKAJcLWAAAidan5Rgg932.png',
        YSKD: 'https://fscdn.zto.com/fs41/M0A/2C/7C/CgRReWO-bRqAMzLQAAAoyonZTZA004.png',
        ZYKD: 'https://fscdn.zto.com/fs21/M00/FF/5D/CgRRhWO-bTeAZztNAAAwEEpP180600.png',
        ZTOLL: 'https://fscdn.zto.com/fs21/M00/FF/81/CgRRhWO-dbCASRGWAAAqE_uOEOA446.png',
        YZKDBG: 'https://fscdn.zto.com/fs41/M0B/2C/90/CgRReWO-bS6Aa2KCAAAjn84qbPs964.png'
      },
      localIp: '',
      choicePhoneList: [], //已选手机号
      popType: '', //弹框类型
      yayunAlertText: ''
    }
  },
  props: {
    print: {
      type: Boolean,
      default: true //  true: 待打印；false: 已打印
    },
    hobbyMaskShow: {
      type: Boolean,
      default: false // 偏好设置遮罩层开关
    },
    showSubmitCourier: {
      type: String,
      default: '0'
    },
    list: {
      type: Array,
      default: () => []
    },
    repeat: {
      type: Boolean,
      default: false
    },
    isLogin: {
      type: Boolean,
      default: true
    },
    supplierItem: {
      type: Object,
      default: null
    },
    searchValue: {
      type: String,
      default: ''
    }
  },
  async mounted() {
    const loginRes = await this.$handleUserLogin(false)
    if (loginRes) {
      this.getEfaceList()
    }
    this.state = app.globalData.store.getters
    this.showYayun()
  },
  methods: {
    showYayun(value) {
      getPropertiesFromApollo({
        apolloKey: 'xcxgateway.printTips'
      }).then(res => {
        if (res.status) {
          this.yayunAlertText = res.result || ''
        } else {
          this.yayunAlertText = ''
        }
      })
    },
    openEfaceTips() {
      this.efaceTipsVisible = true
    },
    closeEfaceTips() {
      this.efaceTipsVisible = false
    },
    closePrintShow() {
      this.nowPrintShow = false
    },
    handleBatchPrintOrder() {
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
      this.executePrint(false)
      this.setOrUpdateUserPrintPrivacySetting()
    },
    handleSureReprintOrder(e) {
      this.efaceList = e.detail.efaceList
      this.selectEface = e.detail.selectEface
      this.privateList = e.detail.privateList
      if (this.selectIndex || this.selectIndex === 0) {
        // 打印
        this.executePrint(true, this.selectIndex)
      } else {
        // 打印
        this.executePrint(false)
      }
      this.queryUserPrintPrivacySetting()
    },
    handleSurePrintOrder(e) {
      this.efaceList = e.detail.efaceList
      this.selectEface = e.detail.selectEface
      this.privateList = e.detail.privateList
      this.daishouMoney = e.detail.daishouMoney
      this.baojiaMoney = e.detail.baojiaMoney
      this.daofuMoney = e.detail.daofuMoney
      if (this.selectIndex || this.selectIndex === 0) {
        // 打印
        this.executePrint(true, this.selectIndex)
      } else {
        // 打印
        this.executePrint(false)
      }
    },
    /**
     * 打印机选择
     */
    printSelect: function() {
      // 进入打印机管理页面
      uni.navigateTo({
        url: `/pagesPackage/center/page/printerManagement/printerManagement?from=newOrder`
      })
    },
    showGetEface(item, index) {
      this.$emit('openEface', {
        data: [item],
        isGetMail: true,
        isBatchPrint: false
      })
    },
    // async showGetEface(item, index) {
    //   this.efaceList = []
    //   this.selectIndex = index
    //   this.baojiaMoney = ''
    //   this.daishouMoney = ''
    //   this.daofuMoney = ''
    //   const ids = [item.id]
    //   uni.showLoading()
    //   const resCheck = await checkPrintOrderMini({
    //     orderList: JSON.stringify(ids)
    //   })
    //   if (resCheck.status) {
    //   } else {
    //     uni.showModal({
    //       title: '提示',
    //       content: resCheck.message,
    //       showCancel: false,
    //       cancelColor: '#333333',
    //       confirmColor: '#0659EE'
    //     })
    //     return
    //   }
    //   // const shareAccount = await queryShareAccount({
    //   //     shareSheetUseDto: JSON.stringify({
    //   // 		useUserId: app.globalData.store.getters.userId
    //   // 	})
    //   // });
    //   // let shareFaceList = [];
    //   // if (shareAccount.status) {
    //   //     shareFaceList = shareAccount.result || [];
    //   // }
    //   let params = {}
    //   if (resCheck.result && resCheck.result.eorderType) {
    //     params.eorderType = resCheck.result.eorderType
    //   }
    //   if (resCheck.result && resCheck.result.expressNo) {
    //     params.expressNo = resCheck.result.expressNo
    //   }
    //   console.log('item', item)
    //   const platformIdList = [item.plateFormId]
    //   params.platformIdList = JSON.stringify(platformIdList)
    //   const res = await getUserElectrialInfoMini({
    //     callChannel: 'miniApp',
    //     ...params
    //   })
    //   // const res = await getUserElectrialInfoMini({
    //   // 	eorderType: resCheck.result ? resCheck.result.eorderType ? resCheck.result.eorderType : '' : '',
    //   // 	expressNo: resCheck.result ? resCheck.result.expressNo ? resCheck.result.expressNo : '' : ''
    //   // })
    //   uni.hideLoading()
    //   if (res.status) {
    //     // const shareFace =  shareFaceList.filter(item => { return item.sheetType === 1}).map(i => {
    //     // 	return {...i, type: 'puShare'}
    //     // })
    //     // const courierShare =  shareFaceList.filter(item => { return item.sheetType !== 1}).map(i => {
    //     // 	return {...i, type: 'xieShare'}
    //     // })
    //     const offlineSheetInfoList = res.result.offlineSheetInfoList.map(item => {
    //       return { ...item, type: 'pu' }
    //     })
    //     const customerProtocolInfos = res.result.customerProtocolInfos.map(item => {
    //       return { ...item, type: 'xie' }
    //     })
    //     const taoBaoSheetInfoResponse = res.result.taoBaoSheetInfoResponse.taoBaoSheetInfo4PrintVOS.map(item => {
    //       return { ...item, type: 'cainiao' }
    //     })
    //     this.efaceList = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse]
    //     if (!this.efaceList || this.efaceList.length === 0) {
    //       uni.showModal({
    //         title: '提示',
    //         content: '您还没有可以使用的中通快递电子面单账号，请先设置电子面单账号',
    //         confirmText: '新增网点',
    //         cancelText: '添快递员',
    //         cancelColor: '#333333',
    //         confirmColor: '#0659EE',
    //
    //         success(res) {
    //           if (res.confirm) {
    //             uni.navigateTo({
    //               url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
    //             })
    //           } else if (res.cancel) {
    //             uni.navigateTo({
    //               url: `/pagesPackage/staffList/staffList`
    //             })
    //           }
    //         }
    //       })
    //       return false
    //     }
    //     this.getEface = true
    //     this.efaceShow = true
    //     this.popType = 'getExpress'
    //     if (this.lists[index].plateFormID !== '线下订单') {
    //       this.isPlateForm = true
    //     } else {
    //       this.isPlateForm = false
    //     }
    //   } else {
    //     uni.showToast({
    //       title: res.message,
    //       icon: 'none',
    //       mask: true
    //     })
    //   }
    // },
    //确认
    async submitGetEface() {
      if (this.noClick) {
        this.noClick = false
        setTimeout(() => {
          this.noClick = true
        }, 2000)
      } else {
        return false
      }

      const orderIds = [this.lists[this.selectIndex].id]
      const privacyList = this.privateList
        .filter(item => {
          return item.checked
        })
        .map(item => item.value)

      if (this.selectEface === null || this.selectEface === '') {
        uni.showToast({
          title: '请选择电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      const serviceInfos =
        this.efaceList[this.selectEface] && this.efaceList[this.selectEface].segmentInfo
          ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || []
          : []
      const selectedService = serviceInfos
        .filter(i => {
          return i.isSelected
        })
        .map(j => j.serviceType)
      // 如果是获取面单则无需校验，如果是底部打印则进行密钥签收校验
      let choicePhoneList = uni.getStorageSync('choicePhoneList')
      // 底部打印
      if (selectedService.includes(26)) {
        if (this.popType === 'direct') {
          //先进行密钥签收判断，再进行手机号校验
          for (let i = 0; i < choicePhoneList.length; i++) {
            if (!choicePhoneList[i]) {
              uni.showToast({
                title: '密钥签收服务要求收件人手机号不能为空',
                mask: true,
                icon: 'none'
              })
              return
            }
          }
        } // 获取面单
        else if (this.popType === 'getExpress') {
          let phoneNum = this.lists[this.selectIndex].recMobile
          if (!phoneNum) {
            uni.showToast({
              title: '密钥签收服务要求收件人手机号不能为空',
              mask: true,
              icon: 'none'
            })
            return
          }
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
      const eface = this.efaceList[this.selectEface]
      // const appreciationList = this.efaceList[this.selectEface].segmentInfo.serviceInfos.filter(item => {
      // 	return item.isSelected;
      // });
      // const printTemplate = await userSettingTemplage.getTemplate();
      // const that = this;
      // console.log('printTemplate: --- ', printTemplate); // 如果接口加载失败并且用户没有选择电子面单的情况下，电子面单类型是未知的
      // // ‘electronicType’是后端是新增的字段，如果是之前没有设置过，则服务端默认返回-1

      // const electronicType = this.faceAccount ? this.faceAccount.electronicType : -1; // 如果是星联面单模板并且电子面单账号是非普通电子面单，则提示用户

      // if (((printTemplate && printTemplate.templateName) || '').indexOf('星联') > 0 && electronicType === 0) {
      //     uni.showToast({
      //         title: '非普通电子面单无法使用星联模板，请更换打印模板',
      //         icon: 'none',
      //         duration: 4000
      //     });
      //     return;
      // }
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
      let param = {
        orderIds: orderIds,
        electronicAccount: {
          provinceName: eface.shipInfos[0].sendProv,
          cityName: eface.shipInfos[0].sendCity,
          countryName: eface.shipInfos[0].sendCountry,
          address: eface.shipInfos[0].sendAddress,
          shopId: eface.shopId,
          vendorCode: eface.vendorCode,
          vendorName: eface.vendorName,
          expressNo: eface?.expressCode || eface?.expressNo || 'ZTO',
          siteCode: eface.siteCode,
          siteName: eface.siteName,
          electronicAccountId: eface.electronicAccountId,
          electronicAccountType: eface.electronicAccountType,
          shareFrom: eface.shareFrom,
          shareId: eface?.shareFlag ? (eface?.type === 'pu' ? eface.electronicId : eface.id) : null,
          sheetType: eface.sheetType
        },
        appreciationParmInfos: appreciationList,
        staffCode: eface?.type === 'xie' ? eface.staffCode || eface.shareSheetAccount : '',
        offLineSheetId: eface?.type === 'pu' ? eface.companyId : eface?.type === 'cainiao' ? eface.id : '',
        eOrderType: eface?.type === 'pu' ? 1 : eface?.type === 'cainiao' ? 2 : eface?.type === 'xie' ? 4 : '',
        version: '4',
        payType:
          eface.expressNo === 'SF' || eface.expressNo === 'EMS' || eface.expressNo === 'ZJS'
            ? eface.selectType
              ? 3
              : 1
            : 3
      }
      const res = await getBillCodeAheadApi(param)
      uni.hideLoading()
      if (res.status) {
        this.efaceShow = false
        if (res.result.errorList.length > 0) {
          if (res.result.errorList[0].message.indexOf('未实名') > -1) {
            uni.showModal({
              title: '温馨提示',
              content: `您的实名信息已失效，请重新填写实名信息`,
              cancelText: '取消',
              confirmText: '去实名',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success: function(res) {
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
            success: function(res) {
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
      // this.getEface = false;
    },
    //下一步
    goNext() {
      if (this.selectEface === null || this.selectEface === '') {
        uni.showToast({
          title: '请选择电子面单',
          icon: 'none',
          mask: true
        })
        return
      }
      const serviceInfos =
        this.efaceList[this.selectEface] && this.efaceList[this.selectEface].segmentInfo
          ? this.efaceList[this.selectEface].segmentInfo.serviceInfos || []
          : []
      const selectedService = serviceInfos
        .filter(i => {
          return i.isSelected
        })
        .map(j => j.serviceType)
      // 如果是获取面单则无需校验，如果是底部打印则进行密钥签收校验
      let choicePhoneList = uni.getStorageSync('choicePhoneList')
      // 底部打印
      if (selectedService.includes(26)) {
        if (this.popType === 'direct') {
          //先进行密钥签收判断，再进行手机号校验
          for (let i = 0; i < choicePhoneList.length; i++) {
            if (!choicePhoneList[i]) {
              uni.showToast({
                title: '密钥签收服务要求收件人手机号不能为空',
                mask: true,
                icon: 'none'
              })
              return
            }
          }
        } // 获取面单
        else if (this.popType === 'getExpress') {
          let phoneNum = this.lists[this.selectIndex].recMobile
          if (!phoneNum) {
            uni.showToast({
              title: '密钥签收服务要求收件人手机号不能为空',
              mask: true,
              icon: 'none'
            })
            return
          }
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
      // console.log('baojiaMoney:', this.baojiaMoney)
      // console.log('daofuMoney:', this.daofuMoney)
      // console.log('daishouMoney:', this.daishouMoney)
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
      const incrementType = Number(item.incrementType)
      if (item.incrementValue) {
        return item.incrementName + '¥' + item.incrementValue
      } else {
        return item.incrementName
      }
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
        let objs = this.courierList[this.selectCourier]
        objs = objs ? objs : {}
        objs.segmentInfo.serviceInfos[index] = item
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
        let objs = this.efaceList[this.selectEface]
        objs = objs ? objs : {}
        objs.segmentInfo.serviceInfos[index] = item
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
    handleSupplierShow() {
      this.closePrintConfig()
      this.setData({
        supplierVisible: !this.supplierVisible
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

    /**
     * 查询协议列表
     */
    getEfaceList: async function() {
      // const shareAccount = await queryShareAccount({
      //     shareSheetUseDto: JSON.stringify({
      // 		useUserId: app.globalData.store.getters.userId
      // 	})
      // });
      // let shareFaceList = [];
      // if (shareAccount.status) {
      //     shareFaceList = shareAccount.result || [];
      // }
      const res = await getUserElectrialInfoMini({
        callChannel: 'miniApp'
      })
      uni.hideLoading()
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
        const eface = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse]
        if (eface.length > 0) {
          this.canShowFaceBtn = true
        } else {
          this.canShowFaceBtn = false
        }

        // this.efaceList = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse];
        // this.courierList = [...res.result.customerProtocolInfos];
      }
    },
    onItemMaskTap() {
      uni.showModal({
        title: '提示',
        content: '订单已被锁，在电脑端解锁后方可操作',
        showCancel: false,
        confirmColor: '#0659EE'
      })
    },

    // 订单来源
    formatOrder: function(e) {
      let orderFrom = ''

      if (!e) {
        return ''
      }

      this.orderFromOptions.forEach(item => {
        if (item.value === e) {
          orderFrom = item.label + '订单'
        }
      })
      return orderFrom
    },

    // 判断登录授权
    async handleUserAuth() {
      uni.navigateTo({
        url: '/pages/authorization/authorization'
      })
    },

    getUserInfo: function(e) {
      if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
        uni.hideLoading()
        this.closeAuthPopup()
        // console.log('用户拒绝授权');
        return
      }

      login().then(() => {
        wxGetUserInfo().then(() => {
          this.$emit('refreshLogin')
        })
        this.closeAuthPopup()
      })
    },

    // 关闭供货商弹窗
    closeSupplierPopup: function() {
      this.setData({
        supplierVisible: false
      })
    },

    // 关闭授权弹窗
    closeAuthPopup: function() {
      this.setData({
        authVisible: false
      })
    },

    // 关闭偏好指引
    closeHobbyGuide: function() {
      this.setData({
        hobbyMaskShow: true
      })
      uni.setStorage({
        key: 'hobby',
        data: true
      })
    },

    // 打开快递员选择
    openCourier: function() {
      this.setData({
        courierVisible: true
      })
    },

    // 关闭快递员选择
    closeCourier: function() {
      this.daishouMoney = ''
      this.daofuMoney = ''
      this.baojiaMoney = ''
      this.setData({
        courierVisible: false
      })
    },

    //MEIYU
    // 确认提交给供货商
    submitSupplierConfig: async function() {
      if (!this.supplierItem) {
        uni.showToast({
          title: '请选择供货商',
          icon: 'none',
          mask: true
        })
        return
      }

      this.closeSupplierPopup()
      let checkedOrder = []
      let successCount = 0
      let failCount = 0
      let agentOrderCount = 0
      let courierOrderCount = 0
      let that = this
      this.checked.map((item, index) => {
        if (item) {
          if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
            agentOrderCount++
          } else {
            checkedOrder.push(this.lists[index])
          }

          if (this.lists[index].platStatus === '0') {
            courierOrderCount++
          }
        }
      })
      // console.log(checkedOrder);

      if (courierOrderCount > 0) {
        //提交给快递员的订单不能提交给供货商
        uni.showModal({
          title: '提示',
          content: '选择的订单已提交给快递员，不可提交给供货商',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }

      if (this.printAll === agentOrderCount) {
        //提交给供货商的订单不能提交给供货商
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给供货商，不可再次提交',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }

      const bb = checkedOrder.map(async (item, index) => {
        if (item) {
          await sumbitProxyOrder({
            submitOrderRequest: JSON.stringify({
              id: item.kdgjOrderId,
              relationId: this.supplierItem.id
            })
          }).then(res => {
            if (res.status) {
              // console.log(res);
              successCount += 1
            } else {
              failCount += 1
            }
          })
        }
      })
      await Promise.all(bb)
      this.closeSupplierPopup()
      this.dataInitialization()
      this.selectNoPrintOrderList() //提交成功落地页

      const url = `/my/submitResult/index?navigationTitle=提交给供货商&title=订单已提交到供货商&successNum=${successCount}&failNum=${failCount +
        agentOrderCount}`
      uni.navigateTo({
        url: agentOrderCount > 0 ? url + '&errorMessage=已提交给供货商的订单不可再次提交给供货商' : url
      })
    },

    // 提交给供货商
    handleSupplierPrintOrder: function() {
      this.setData({
        supplierVisible: true
      })
    },

    // 选择供货商
    selectSupplier: function() {
      uni.navigateTo({
        url: `/pagesPackage/agentModel/mySupplier/mySupplier`
      })
    },

    // 提交给快递员打印
    submitCourierPrint(item) {
      // const plate = []
      const list = []
      if (item) {
        this.$emit('openEface', {
          data: [item],
          isGetMail: false,
          isBatchPrint: false,
          isCourier: true
        })
        // this.setData({
        //   isDirectSubmitCourier: true,
        //   courierIndex: index
        // })
      } else {
        this.checked.map((item, index) => {
          if (item) {
            // plate.push(this.lists[index].plateFormID)
            list.push(this.lists[index])
          }
        })
        // const incrementList = []
        // list.forEach(item => {
        //   if (item.orderIncrementInfos && item.orderIncrementInfos.length > 0) {
        //     incrementList.push(item.orderIncrementInfos)
        //   }
        // })
        // console.log('incrementList=====================', incrementList)
        // if (incrementList.length > 0) {
        //   uni.showModal({
        //     title: '提示',
        //     content: '有增值的订单不可以批量提交给协议快递员，请重新选择订单',
        //     showCancel: false,
        //     cancelColor: '#333333',
        //     confirmColor: '#0659EE'
        //   })
        //   return
        // }
        // console.log('list===========', list)
        // const plateList = Array.from(new Set(plate))
        // if (plateList.length === 1) {
        //   if (plateList[0] !== '线下订单') {
        //     this.isPlateForm = true
        //   } else {
        //     this.isPlateForm = false
        //   }
        // } else {
        //   this.isPlateForm = false
        // }
        console.log('list=====', list)
        this.$emit('openEface', {
          data: list,
          isGetMail: false,
          isBatchPrint: this.checked && this.checked.length > 1,
          isCourier: true
        })
        // if (this.lists[index].plateFormID !== '线下订单') {
        // 	this.isPlateForm = true;
        // } else {
        // 	this.isPlateForm = false;
        // }
      }
      // var that = this
      // this.protocolDetailsByUserValid().then(function(res) {
      //   if (res) {
      //     that.openCourier()
      //     // if (that.courierlist.length === 1) {
      //     // 	that.onSelectedCourierlist({
      //     // 		currentTarget: {
      //     // 			dataset: {
      //     // 				item: that.courierlist[0]
      //     // 			}
      //     // 		}
      //     // 	});
      //     // } else {
      //     // 	that.openCourier();
      //     // }
      //   }
      // })
    },
    async singlePrint(item, index) {
      // let choiceIndex=[]
      // if(this.checked && this.checked.length > 0){
      //   this.checked.map((item,index)=>{
      //     console.log("item",item)
      //     if(item){
      //       choiceIndex.push(index)
      //     }
      //   })
      // }
      // let choicePhoneList=[]
      // console.log(choiceIndex,"=====已选择=====1")
      //
      // for (let i=0; i<this.lists.length; i++){
      //   for (let j=0; j<choiceIndex.length; j++){
      //     if(i===choiceIndex[j]){
      //       choicePhoneList.push(this.lists[i].recMobile)
      //     }
      //   }
      // }
      // console.log(choicePhoneList,"=====已选择=====2")
      // uni.setStorageSync('choicePhoneList',choicePhoneList);

      this.selectIndex = index
      // console.log(item)
      if (item.plateFormId === 'TaoBao') {
        const addressRes = await pageAddress({
          type: 1,
          keyword: '',
          pageSize: 10,
          current: 1
        })
        // console.log('addressRes', addressRes)
        if (!addressRes.status) {
          uni.showToast({
            title: addressRes.message,
            icon: 'none',
            mask: true
          })
          return
        }
        if (addressRes.list.length === 0) {
          uni.showModal({
            title: '提示',
            content: '当前账号没有发件人，请先去维护发件人',
            confirmText: '去维护',
            cancelText: '取消',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success(res) {
              if (res.confirm) {
                uni.navigateTo({
                  url: `/pagesActivity/sendAddressBook/sendAddressBook`
                })
              } else if (res.cancel) {
              }
            }
          })
          return false
        } else if (addressRes.list.length > 1) {
          if (!addressRes.list[0].isdefault) {
            uni.showModal({
              title: '提示',
              content: '当前账号没有默认发件人',
              confirmText: '去设置',
              cancelText: '取消',
              cancelColor: '#333333',
              confirmColor: '#0659EE',
              success(res) {
                if (res.confirm) {
                  uni.navigateTo({
                    url: `/pagesActivity/sendAddressBook/sendAddressBook`
                  })
                } else if (res.cancel) {
                }
              }
            })
            return false
          }
        }
      }
      this.$emit('openEface', {
        data: [item],
        isGetMail: false,
        isBatchPrint: false
      })
    },
    // item直接打印
    handlePrintOrder: async function(e) {
      this.getEface = false
      let plate = []
      let express = []
      const ids = []
      const printData = []
      let agentOrder = [] // 直接打印
      let courierOrder = []
      let plateFormId = ''
      let platformIdList = []
      // const incrementList = []
      if (this.printAll > this.batchPrintNum) {
        uni.showModal({
          title: '提示',
          content: `一次最多可批量打印${this.batchPrintNum}单`,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }

      // 到付订单数组
      this.checked.map((item, index) => {
        if (item) {
          plateFormId = this.lists[index].plateFormId
          platformIdList.push(this.lists[index].plateFormId)
          // if (this.lists[index].orderIncrementInfos && this.lists[index].orderIncrementInfos.length > 0) {
          //   incrementList.push(this.lists[index].orderIncrementInfos)
          // }
          ids.push(this.lists[index].id)
          express.push(this.lists[index].expressNo)
          plate.push(this.lists[index].plateFormID)
          printData.push(this.lists[index])
          if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
            agentOrder.push(this.lists[index])
          }
          if (this.lists[index].platStatus === '0') {
            courierOrder.push(this.lists[index])
          }
        }
      })
      // console.log('incrementList=====================', incrementList)
      // if (incrementList.length > 0) {
      //   uni.showModal({
      //     title: '提示',
      //     content: '有增值的订单不可以批量打印，请重新选择订单',
      //     showCancel: false,
      //     cancelColor: '#333333',
      //     confirmColor: '#0659EE'
      //   })
      //   return
      // }
      if (courierOrder.length > 0) {
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给快递员，请联系快递员打印',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      if (agentOrder.length > 0) {
        uni.showModal({
          title: '提示',
          content: '您的订单已提交给供货商，请联系供货商打印',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
        return
      }
      // express = Array.from(new Set(express));
      // plate = Array.from(new Set(plate));
      // if (express.length > 1) {
      // 	uni.showModal({
      // 		title: '提示',
      // 		content: '请选择相同物流公司的订单进行批量操作',
      // 		showCancel: false,
      // 		cancelColor: '#333333',
      // 		confirmColor: '#0659EE'
      // 	});
      // 	return;
      // }
      // if (plate.includes('拼多多订单') || plate.includes('快手订单')) {
      // 	uni.showModal({
      // 		title: '提示',
      // 		content: '拼多多、快手单号请在网页端进行打印',
      // 		showCancel: false,
      // 		cancelColor: '#333333',
      // 		confirmColor: '#0659EE'
      // 	});
      // 	return;
      // }
      // uni.showLoading()
      // let resCheck = {}
      // if (plateFormId !== 'TaoBao') {
      //   resCheck = await checkPrintOrderMini({
      //     orderList: JSON.stringify(ids)
      //   })
      //   if (resCheck.status) {
      //   } else {
      //     uni.hideLoading()
      //     uni.showModal({
      //       title: '提示',
      //       content: resCheck.message,
      //       showCancel: false,
      //       cancelColor: '#333333',
      //       confirmColor: '#0659EE'
      //     })
      //     return
      //   }
      // }
      this.$emit('openEface', {
        data: printData,
        isGetMail: false,
        isBatchPrint: this.checked && this.checked.length > 1
      })
      // try {
      //   this.efaceList = []
      //   this.daishouMoney = ''
      //   this.baojiaMoney = ''
      //   this.daofuMoney = ''
      //   // const shareAccount = await queryShareAccount({
      //   //     shareSheetUseDto: JSON.stringify({
      //   // 		useUserId: app.globalData.store.getters.userId
      //   // 	})
      //   // });
      //   // let shareFaceList = [];
      //   // if (shareAccount.status) {
      //   //     shareFaceList = shareAccount.result || [];
      //   // }
      //   let params = {}
      //   if (plateFormId !== 'TaoBao') {
      //     if (resCheck.result && resCheck.result.eorderType) {
      //       params.eorderType = resCheck.result.eorderType
      //     }
      //     if (resCheck.result && resCheck.result.expressNo) {
      //       params.expressNo = resCheck.result.expressNo
      //     }
      //   } else {
      //     params.platformId = plateFormId
      //   }
      //   console.log('platformIdList', platformIdList)
      //   params.platformIdList = JSON.stringify(platformIdList)
      //   const res = await getUserElectrialInfoMini({
      //     callChannel: 'miniApp',
      //     ...params
      //   })
      //   // const res = await getUserElectrialInfoMini({
      //   // 	eorderType: resCheck.result ? resCheck.result.eorderType ? resCheck.result.eorderType : '' : '',
      //   // 	expressNo: resCheck.result ? resCheck.result.expressNo ? resCheck.result.expressNo : '' : ''
      //   // });
      //   uni.hideLoading()
      //   if (res.status) {
      //     // const shareFace =  shareFaceList.filter(item => { return item.sheetType === 1}).map(i => {
      //     // 	return {...i, type: 'puShare'}
      //     // })
      //     // const courierShare =  shareFaceList.filter(item => { return item.sheetType !== 1}).map(i => {
      //     // 	return {...i, type: 'xieShare'}
      //     // })
      //     const offlineSheetInfoList = res.result.offlineSheetInfoList.map(item => {
      //       return { ...item, type: 'pu' }
      //     })
      //     const customerProtocolInfos = res.result.customerProtocolInfos.map(item => {
      //       return { ...item, type: 'xie' }
      //     })
      //     const taoBaoSheetInfoResponse = res.result.taoBaoSheetInfoResponse.taoBaoSheetInfo4PrintVOS.map(item => {
      //       return { ...item, type: 'cainiao' }
      //     })
      //     const efaceList = [...offlineSheetInfoList, ...customerProtocolInfos, ...taoBaoSheetInfoResponse]
      //     if (efaceList.length === 0) {
      //       uni.showModal({
      //         title: '提示',
      //         content: '您还没有可以使用的中通快递电子面单账号，请先设置电子面单账号',
      //         confirmText: '新增网点',
      //         cancelText: '添快递员',
      //         cancelColor: '#333333',
      //         confirmColor: '#0659EE',
      //
      //         success(res) {
      //           if (res.confirm) {
      //             uni.navigateTo({
      //               url: `/pagesPackage/center/page/eFaceAccount/eFaceAccount`
      //             })
      //           } else if (res.cancel) {
      //             uni.navigateTo({
      //               url: `/pagesPackage/staffList/staffList`
      //             })
      //           }
      //         }
      //       })
      //       return false
      //     }
      //     this.efaceList = efaceList
      //     if (plate.length === 1) {
      //       if (plate[0] === '线下订单') {
      //         this.isPlateForm = false
      //       } else {
      //         this.isPlateForm = true
      //       }
      //     } else if (plate.length > 1) {
      //       this.isPlateForm = false
      //     }
      //     this.efaceShow = true
      //     this.popType = 'direct'
      //   } else {
      //     uni.showToast({
      //       title: res.message,
      //       icon: 'none',
      //       mask: true
      //     })
      //   }
      // } catch (e) {
      //   uni.hideLoading()
      //   // console.warn('获取面单', e);
      // }

      // const index = parseInt(e.currentTarget.dataset.ind);
      // // const item = this.lists[index];
      // this.selectIndex = index
      // if (index || index === 0) {
      // 	// 打印
      // 	this.printOrder(true, index);
      // } else {
      // 	// 打印
      // 	this.printOrder(false);
      // }
      // this.queryUserPrintPrivacySetting()
    },

    // 打开偏好设置弹窗（打印设置事件）
    openHobby: function() {
      const list = []
      this.checked.map((item, index) => {
        if (item) {
          list.push(this.lists[index])
        }
      })
      this.isShopVersionOrder = list.map(i => i.platformId).includes('LocalStore')
      console.log('this.isShopVersionOrder', this.isShopVersionOrder)
      this.setData({
        hobbyVisible: true,
        hobbyMaskShow: true
      })
    },

    /**
     * 关闭偏好设置弹框
     */
    closeHobby: function() {
      this.setData({
        hobbyVisible: false
      })
    },

    // 直接打印
    directPrint: function() {
      var that = this
      that.setData({
        showSubmitCourier: '0'
      })
      that.closeHobby()
      // let params = {
      // 	mode: '0',
      // 	preferenceValue: '0'
      // };
      // setUserHobby({
      // 	request: JSON.stringify(params)
      // }).then(function(res) {
      // 	that.setData({
      // 		showSubmitCourier: '0'
      // 	});
      // 	that.closeHobby();
      // });
    },

    // 偏好设置提交给供货商
    submitSupplierHobbySet: function() {
      var that = this
      that.setData({
        showSubmitCourier: '3'
      })
      that.closeHobby()
      // let params = {
      // 	mode: '0',
      // 	preferenceValue: '3'
      // };
      // setUserHobby({
      // 	request: JSON.stringify(params)
      // }).then(function(res) {
      // 	that.setData({
      // 		showSubmitCourier: '3'
      // 	});
      // 	that.closeHobby();
      // });
    },

    // 批量提交给快递员
    onBatSubmit: async function(arr, agentOrderCount) {
      if (arr.length > 20) {
        uni.showModal({
          title: '提示',
          content: '一次最多可批量提交20单',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
      }
      uni.showLoading()
      const res = await zztOrderNumberBat({
        orders: JSON.stringify({
          orderNumbersVO: arr
        }),
        version: '4'
      })
      uni.hideLoading()
      if (res.status) {
        let errMessage = '订单提交成功' + res.result.successCount + '条，失败' + res.result.failCount + '条'
        let params = {
          title: '提示',
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        }

        if (Number(res.result.failCount) > 0) {
          if (res.result.failList[0].message.indexOf('面单余额已用完') === -1) {
            errMessage += '\n原因:' + res.result.failList[0].message
          } else {
            errMessage = res.result.failList[0].message
            params.cancelText = '拨打电话'
            params.cancelColor = '#333333'
            params.showCancel = true

            params.success = modalRes => {
              if (modalRes.confirm) {
                //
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
          //提交成功落地页
          const url = `/my/submitResult/index?navigationTitle=提交结果&title=订单已提交到快递员&successNum=${
            res.result.successCount
          }&failNum=${parseInt(res.result.failCount) + agentOrderCount}`
          uni.navigateTo({
            url: agentOrderCount > 0 ? url + '&errorMessage=已提交给供货商的订单不可提再交给快递员' : url
          })
        }

        this.setData({
          isDirectSubmitCourier: false,
          courierIndex: null
        }) // 刷新页面
        // this.triggerEvent('refresh', '')

        this.onPullDownRefreshEvent()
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
            success: function(res) {
              if (res.confirm) {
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
                )
                app.globalData.query = {}
                uni.navigateTo({
                  url: `/pagesPackage/applyAgreement/applyAgreement?staffCode=${arr[0].empCode}&from=realName`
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
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE'
        })
      }
    },

    // 选择快递员
    isSelectSubmitCourier: function(e) {
      this.courierVisible = false
      try {
        const arr = []
        var agentOrderCount = 0 // 已提交给供货商的订单数量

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
        if (this.isDirectSubmitCourier) {
          arr.push({
            orderNumber: this.lists[this.courierIndex].tid,
            payType: courierConfig.payType ? courierConfig.payType.toString() : '3',
            empCode: courierConfig.staffCode,
            staffName: courierConfig.staffName,
            appreciationParmInfos: appreciationList,
            status: '0'
          })
        } else {
          let plate = []
          let express = []
          this.checked.map((item, index) => {
            if (item) {
              if (this.lists[index].agentStatus === 1 || this.lists[index].agentStatus === 3) {
                agentOrderCount++
              } else if (this.lists[index].platStatus !== '0' && this.lists[index].platStatus !== '1') {
                express.push(this.lists[index].expressNo)
                plate.push(this.lists[index].plateFormID)
                arr.push({
                  orderNumber: this.lists[index].tid,
                  payType: courierConfig.payType ? courierConfig.payType.toString() : '3',
                  empCode: courierConfig.staffCode,
                  staffName: courierConfig.staffName,
                  appreciationParmInfos: appreciationList,
                  status: '0'
                })
              }
            }
          })
          express = Array.from(new Set(express))
          plate = Array.from(new Set(plate))
          if (express.length > 1) {
            uni.showModal({
              title: '提示',
              content: '请选择相同物流公司的订单进行批量操作',
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
            return
          }
          // if (plate.lenth === 1) {
          // 	if (plate[0] === '线下订单') {
          // 		this.isPlateForm = false;
          // 	} else {
          // 		this.isPlateForm = true;
          // 	}
          // } else if (plate.length > 1) {
          // 	this.isPlateForm = true;
          // }
        }

        if (this.printAll === arr.length || this.isDirectSubmitCourier) {
          this.onBatSubmit(arr, agentOrderCount)
        } else {
          if (this.printAll === agentOrderCount) {
            uni.showModal({
              title: '提示',
              content: '您的订单已提交给供货商，不可提交给快递员',
              showCancel: false,
              cancelColor: '#333333',
              confirmColor: '#0659EE'
            })
            return
          }

          uni.showModal({
            title: '提示',
            content:
              arr.length == 0 ? '选择的订单已经提交给业务员' : '部分订单已提交给快递员，仅将未操作的订单提交给快递员',
            cancelColor: '#333333',
            confirmColor: '#0659EE',
            success: async resp => {
              if (resp.confirm && arr.length != 0) {
                this.onBatSubmit(arr, agentOrderCount)
              } else if (resp.cancel) {
                // console.log('用户点击取消')
              }
            }
          })
        }
      } catch (e) {
        // console.warn('提交给快递员', e);
      }
    },

    // 协议快递员的状态判断
    protocolDetailsByUserValid: async function() {
      var that = this
      this.courierList = []
      const res = await getUserElectrialInfoMini({
        callChannel: 'miniApp'
      })

      if (res.status) {
        if (res.result.customerProtocolInfos.length === 0) {
          uni.showModal({
            title: '提示',
            content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
            confirmText: '操作指南',
            cancelColor: '#333333',
            confirmColor: '#0659EE',

            success(res) {
              if (res.confirm) {
                that.closeHobby()
                uni.navigateTo({
                  url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
                })
              } else if (res.cancel) {
                that.closeHobby()
              }
            }
          })
          return false
        }
        if (res.result.customerProtocolInfos.length === 1 && res.result.customerProtocolInfos[0].shareFlag) {
          uni.showModal({
            title: '提示',
            content: '你还没有与快递员建立协议关系，无法进行【提交给快递员】设置。如何与快递员建立协议关系？',
            confirmText: '操作指南',
            cancelColor: '#333333',
            confirmColor: '#0659EE',

            success(res) {
              if (res.confirm) {
                that.closeHobby()
                uni.navigateTo({
                  url: `/pages/index/page/h5view/h5view?url=${encodeURIComponent(helpUrl)}`
                })
              } else if (res.cancel) {
                that.closeHobby()
              }
            }
          })
          return false
        }
        if (res.result.customerProtocolInfos.length >= 1) {
          if (res.result.customerProtocolInfos[0].status === 0) {
            uni.showModal({
              title: '提示',
              content: '你发起与快递员协议申请正处于审核状态，无法进行【提交给快递员】设置。是否去提醒快递员审核？',
              confirmText: '去提醒',
              cancelColor: '#333333',
              confirmColor: '#0659EE',

              success(res) {
                if (res.confirm) {
                  that.closeHobby()
                  uni.navigateTo({
                    url: '/pagesPackage/staffList/staffList'
                  })
                } else if (res.cancel) {
                  that.closeHobby()
                }
              }
            })
            return false
          } else if (
            res.result.customerProtocolInfos[0].status === 2 ||
            res.result.customerProtocolInfos[0].status === 3
          ) {
            uni.showModal({
              title: '提示',
              content:
                '你发起与快递员协议申请审核未通过/已终止合作，无法进行【提交给快递员】设置。是否去去查看申请详情？',
              confirmText: '去查看',
              cancelColor: '#333333',
              confirmColor: '#0659EE',

              success(res) {
                if (res.confirm) {
                  that.closeHobby()
                  uni.navigateTo({
                    url: '/pagesPackage/staffList/staffList'
                  })
                } else if (res.cancel) {
                  that.closeHobby()
                }
              }
            })
            return false
          }

          // const courierlist = [];
          // res.result.customerProtocolInfos.map((item, index) => {
          // 	if (item.status === 1) {
          // 		courierlist.push(item);
          // 	}
          // });
          this.setData({
            courierList: res.result.customerProtocolInfos.filter(i => {
              return !(i && i.shareFlag)
            })
          })
          return true
        }
      } else {
      }
    },

    // 提交给快递员
    submitToCourier: function() {
      var that = this

      try {
        that.setData({
          showSubmitCourier: '1'
        })
        that.closeHobby()
      } catch (e) {
        // console.warn('获取快递员列表', e);
      }
    },

    // 更多
    onMore: function(e) {
      const val = e.currentTarget.dataset
      const list = this.lists[val.ind]
      this.selectIndex = val.ind
      this.$emit('more', {
        detail: {
          ind: val.ind,
          submit: val.submit,
          eface: list.billCode ? true : false,
          repeat: this.repeat,
          list: list,
          canShowFaceBtn: this.canShowFaceBtn
        }
      })
    },

    //获取打印发货订单列表
    selectNoPrintOrderList: async function() {
      if (!app.globalData.store.getters.mobile) {
        return
      } // 判断数据是否加载完全

      if (this.currentTotal >= this.total) {
        return
      }
      const that = this
      //  if (wx.getLocalIPAddress) {
      // wx.getLocalIPAddress({
      //   success(res) {
      //     console.log('getLocalIPAddress', res)
      //     that.localIp = res.localip
      //   }
      // })
      //  }
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      const param = {
        shopIds: this.shopId,
        platformId: this.platformId,
        miniKeyWord: this.value,
        startDate: this.beforeDate,
        endDate: this.afterDate,
        pageNum: this.currentPage,
        pageSize: 10,
        orderStatus: null,
        printStatus: this.print ? 1 : 3,
        // 待打印 1；已打印 3
        agentType: this.proxyStatus
      }
      // console.log('查询参数param：', param);
      // console.log(this.print);
      // console.log(this.printAll);
      try {
        const res = await queryStoreOrderMiniListApi(param)

        if (res.status) {
          let array = res.result.list
          const shopIds = this.shopIdList
          let len = this.length
          array.forEach((item, i) => {
            array[i].plateFormId = array[i].platformId
            array[i].plateFormID = that.formatOrder(array[i].platformId)
            const j = shopIds.indexOf(item.shopId)
            item.isTouchMove = false

            if (j >= 0) {
              item.shopName = this.shopList[j]
            }

            if (item.billStatus === 1 && item.orderStatus !== 3) {
              len = ++len
            } else {
              len = len
            }
          })
          that.setData({
            length: len,
            currentTotal: this.currentTotal === -1 ? 0 : this.currentTotal
          })
          that.setData({
            total: res.result.total,
            lists: this.lists.concat(array),
            currentTotal: this.currentTotal + array.length,
            loadOver: this.currentTotal + array.length >= res.result.total ? true : false
          })
          this.$emit('empty', {
            detail: res.result.total === 0 ? false : true
          })
          uni.hideLoading()
          uni.stopPullDownRefresh()
          return
        }

        uni.hideLoading()
        uni.stopPullDownRefresh()
        uni.showModal({
          title: '提示',
          content: res.message,
          showCancel: false,
          cancelColor: '#333333',
          confirmColor: '#0659EE',
          success: r => {
            if (res.message === '存在无发件人订单，请先设置默认寄件人！') {
              if (r.confirm) {
                uni.navigateTo({
                  url: '/pagesActivity/sendAddressBook/sendAddressBook'
                })
              }
            }
          }
        })
      } catch (e) {
        uni.hideLoading()
        uni.stopPullDownRefresh()
        // console.warn('获取待发货订单列表失败：', e);
      }
    },

    // 时间范围查询
    timeRangeEvent: function(e) {
      const value = e.detail
      // console.log(value);
      this.setData({
        beforeDate: value.beforeDate,
        afterDate: value.afterDate,
        shopId: value.shopId,
        shopName: value.shopName,
        platformId: value.platformId,
        proxyStatus: value.proxyStatus
      })

      if (!value.search) {
        this.dataInitialization()
        this.selectNoPrintOrderList()
      }
    },

    // 取消订单
    deleteEvent: async function(ids) {
      const that = this

      try {
        let res = await storeOrderDeleteApi({
          kdgjOrderIdList: ids
        })

        if (res.status) {
          uni.showToast({
            title: '删除成功!',
            icon: 'none',
            mask: true
          })
          that.dataInitialization()
          setTimeout(() => {
            that.selectNoPrintOrderList()
          }, 1100)
          return
        }

        uni.showToast({
          title: res.message,
          icon: 'none',
          mask: true
        })
      } catch (e) {
        console.warn('删除失败：', e)
      }
    },

    //页面相关事件处理函数--监听用户下拉动作
    onPullDownRefreshEvent: function() {
      this.dataInitialization()
      this.selectNoPrintOrderList()
    },

    // 页面上拉触底事件的处理函数
    onReachBottomEvent: function() {
      this.setData({
        currentPage: this.currentPage + 1
      })
      this.selectNoPrintOrderList()
    },

    // 查看详情
    onDetail: function(e) {
      this.$emit('detail', {
        detail: {
          list: this.lists[e.currentTarget.dataset.ind]
        }
      })
    },

    // 选择一项
    onSelect: function(item, index) {
      // const index = parseInt(e.currentTarget.dataset.ind);
      const _data = this
      const count = _data.checked[index] ? _data.printAll - 1 : _data.printAll + 1
      this.checked[index] = _data.checked[index] ? false : true

      this.setData({
        printAll: count
      })

      let choiceIndex = []
      if (this.checked && this.checked.length > 0) {
        this.checked.map((item, index) => {
          if (item) {
            choiceIndex.push(index)
          }
        })
      }
      let choicePhoneList = []
      for (let i = 0; i < this.lists.length; i++) {
        for (let j = 0; j < choiceIndex.length; j++) {
          if (i === choiceIndex[j]) {
            choicePhoneList.push(this.lists[i].receiver?.recMobile)
          }
        }
      }
      uni.setStorageSync('choicePhoneList', choicePhoneList)
      console.log(uni.getStorageSync('choicePhoneList'))
    },

    // 全选
    onSelectAll: function() {
      if (this.isSelect) {
        return
      }

      this.setData({
        isSelect: true
      })
      const _data = this
      const array = _data.lists
      let bool = 0

      _data.checked.some((item, i) => {
        if (item) {
          bool++
        }
      })

      let idList = []
      let checkedList = []
      let isCheck = bool === array.length ? false : true
      array.map((item, i) => {
        if (!_data.checked[i]) {
          idList[i] = item.id
        } else {
          idList[i] = ''
        }

        checkedList[i] = isCheck
      })
      this.setData({
        isSelect: false,
        ['id']: idList,
        ['checked']: checkedList,
        printAll: bool === array.length ? 0 : array.length
      })
    },

    // 查看物流
    onExpress: function(e) {
      const index = parseInt(e.currentTarget.dataset.ind)
      const list = this.lists[index]
      const info = {
        tid: list.tid,
        shopId: list.shopId,
        billCode: list.billCode,
        expressNo: list.expressNo,
        expressName: list.expressName
      }
      this.$emit('express', {
        detail: {
          info: list
        }
      })
    },

    //数据初始化
    dataInitialization: function() {
      this.setData({
        length: 0,
        lists: [],
        currentPage: 1,
        total: 0,
        currentTotal: -1,
        checked: [],
        printAll: 0
      })
    },

    // 阻止滑动
    catchtouchmove() {
      return
    },

    copyValue(value) {
      uni.showToast({
        title: '请长按运单号复制',
        icon: 'none'
      })
      // utils.copyValue(value)
      // console.log('占位：函数 copyValue 未声明');
    },

    touchmove() {
      // console.log('占位：函数 touchmove 未声明');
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
  },
  /* 就是👇这句 记得加上 ❗️❗️ */
  options: { styleIsolation: 'shared' },
  watch: {
    showSubmitCourier: {
      handler: function(newValue, oldValue) {
        this.setData({
          showSubmitCourier: newValue
        })
      },

      immediate: true
    },

    list: {
      handler: function(newValue, oldValue) {
        this.setData({
          list: newValue
        })
      },

      immediate: true,
      deep: true
    },

    repeat: {
      handler: function(newValue, oldValue) {
        this.setData({
          repeat: newValue
        })
      },

      immediate: true
    },

    isLogin: {
      handler: function(newValue, oldValue) {
        this.setData({
          isLogin: newValue
        })
      },

      immediate: true
    },

    supplierItem: {
      handler: function(newValue, oldValue) {
        this.setData({
          supplierItem: newValue
        })
      },

      immediate: true,
      deep: true
    },

    searchValue: {
      handler: function(newValue, oldValue) {
        this.setData({
          value: newValue
        })
      },

      immediate: true
    }
  }
}
</script>
<style scoped lang="scss">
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
.tips {
  background-color: rgba(250, 173, 20, 0.1);
  padding: 14rpx 20rpx;
  color: #faad14;
  font-size: 24rpx;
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
      border-right: 1rpx solid rgba(0, 0, 0, 0.1);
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
      border: 2rpx solid #0659ee;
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
          font-weight: 400;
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
.hasTotal {
  padding-top: 190rpx !important;
}
.container {
  padding: 0rpx 0 100rpx 0;
}

.listCount {
  font-size: 28rpx;
  color: #333;
  padding: 20rpx 30rpx;
}

.info {
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  margin: 10rpx 20rpx;
  border-radius: 16rpx;
}

.send_box,
.print_send_box {
  position: relative;
  width: 100%;
  height: 80rpx;
  line-height: 78rpx;
  padding: 0 30rpx 0 90rpx;
  box-sizing: border-box;
  border-bottom: 1rpx solid #e6e6e6;
}

.print_send_box {
  padding-left: 30rpx;
}

.icon-box1 {
  position: absolute;
  left: 0rpx;
  top: 0;
  width: 90rpx;
  height: 78rpx;
}

.icon {
  position: absolute;
  left: 30rpx;
  top: 20%;
}

.order_time {
  display: inline-block;
  color: #666;
  font-size: 26rpx;
  vertical-align: top;
}
.plateFormID {
  float: right;
  color: #222;
  font-size: 28rpx;
  text-align: right;
}
.send_name {
  float: right;
  color: #222;
  font-size: 28rpx;
  text-align: right;
  max-width: 240rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
}

.send_name .nickNamePic {
  width: 44rpx;
  height: 44rpx;
  border-radius: 50%;
}

.nickNamePic {
  margin-right: 10rpx;
}

.rec_img {
  width: 40rpx;
  height: 40rpx;
}

.shareButton {
  width: 154rpx;
  height: 50rpx;
  background: #fff;
  border: 1rpx solid #999;
  border-radius: 12rpx;
  color: #999;
  font-size: 24rpx;
  line-height: 54rpx;
  display: inline-block;
  margin-right: 10rpx;
  line-height: 50rpx;
}

.shareButton::after {
  border: none;
}

.express_billcode {
  padding: 20rpx;
  color: #333;
  font-size: 26rpx;
  background-color: #ebf4ff;
  border-radius: 8rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 20rpx 30rpx 0 30rpx;
  .express_billcode-left {
    display: flex;
    align-items: center;
    .express-image {
      width: 32rpx;
      height: 32rpx;
      margin-right: 10rpx;
    }
  }
  .express_billcode-right {
    font-size: 26rpx;
    font-weight: 500;
    color: #333333;
  }
}

.rec_name {
  line-height: 44rpx;
  display: flex;
  align-items: center;
  color: #333;
  font-size: 28rpx;
  font-weight: 600;
}

.text {
  margin-right: 20rpx;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 310rpx;
  display: inline-block;
}

.rec_addr {
  color: #666;
  font-size: 26rpx;
  line-height: 44rpx;
}

.rec_more {
  color: #666;
  font-size: 24rpx;
  width: 100rpx;
  display: inline-block;
  padding-left: 30rpx;
}

.rec_more .rec_more_image {
  width: 44rpx;
  height: 44rpx;
}

.orderItemBottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1rpx solid #e6e6e6;
  height: 100rpx;
}

.orderItemOperation {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-right: 30rpx;
  .hobbyOperationBtn {
    height: 60rpx;
    border-radius: 30rpx;
    background-color: #ffffff;
    border: 1rpx solid #e5e5e5;
    font-size: 24rpx;
    display: inline-block;
    padding-left: 30rpx;
    padding-right: 30rpx;
    margin-right: 20rpx;
    &::after {
      border: none;
    }
  }
}

.orderOperationBtn {
  height: 60rpx;
  border-radius: 30rpx;
  font-size: 24rpx;
  display: inline-block;
}

.orderOperationBtn::after {
  border: none;
}

.rec_expressor {
  float: right;
  color: #666;
  font-size: 24rpx;
  padding: 20rpx 30rpx 20rpx 0;
}

.tab {
  position: relative;
  width: 100%;
  height: 88rpx;
  background-color: #fff;
}

.tab-title {
  display: inline-block;
  width: 50%;
  line-height: 88rpx;
  color: #999;
  font-size: 30rpx;
  text-align: center;
  box-sizing: border-box;
}

.tab-title-curr {
  color: #0659ee;
  border-bottom: 4rpx solid #0659ee;
  font-size: 30rpx;
  text-align: center;
  box-sizing: border-box;
}

.loadOver {
  width: 100%;
  height: 70rpx;
  line-height: 70rpx;
  text-align: center;
  color: #999;
  font-size: 24rpx;
  background-color: #f2f4f7;
}

.info-box,
._info-box {
  width: 100%;
  margin-top: 20rpx;
  box-sizing: border-box;
  display: flex;
  justify-content: space-between;
  overflow: hidden;
}

.content-box {
  position: relative;
  width: 100%;
  padding: 20rpx 30rpx;
  line-height: 22px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  .increment-list {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    .increment-column {
      background-color: #fefaf3;
      border-radius: 8rpx;
      padding: 6rpx 8rpx;
      font-size: 24rpx;
      font-weight: 400;
      color: #ff9700;
      margin: 10rpx 20rpx 0 0;
    }
  }
}

.look_express {
  width: 154rpx;
  line-height: 46rpx;
  font-size: 24rpx;
  text-align: center;
  color: #999;
  border: 1rpx solid #999;
  border-radius: 12rpx;
}

.delete,
._delete {
  width: 200rpx;
  line-height: 210rpx;
  text-align: center;
  font-size: 32rpx;
  color: #fff;
  background-color: #f95252;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  -webkit-transform: translateX(200rpx);
  transform: translateX(200rpx);
  -webkit-transition: all 0.4s;
  transition: all 0.4s;
}

.touch-move-active .info,
.touch-move-active .delete,
.touch-move-active ._delete {
  -webkit-transform: translateX(0);
  transform: translateX(0);
}

.status-box {
  position: absolute;
  top: 8rpx;
  right: 30rpx;
}

.status,
.status1,
.status2 {
  display: inline-block;
  height: 50rpx;
  line-height: 50rpx;
  font-size: 28rpx;
  text-align: center;
}

.status {
  color: #fd5454;
}

.status1 {
  color: #5fb8fa;
}

.status2 {
  color: #bebebe;
}

.replay {
  border-radius: 50rpx;
  position: absolute;
  bottom: 20rpx;
  right: 30rpx;
  width: 140rpx;
  height: 50rpx;
  line-height: 50rpx;
  text-align: center;
  border: 1px solid #e6e6e6;
  color: #333;
  font-size: 28rpx;
}

._delete {
  height: 260rpx;
  line-height: 260rpx;
}

.info1,
.info2 {
  display: inline-block;
  font-size: 26rpx;
  box-sizing: border-box;
  vertical-align: middle;
}

.info1 {
  width: 100%;
  padding-left: 48rpx;
}

.info2 {
  width: calc(100% - 120rpx);
  padding-left: 52rpx;
}

.name {
  line-height: 46rpx;
  color: #333;
  font-size: 30rpx;
}

.tid {
  font-size: 28rpx;
}

.addr {
  line-height: 45rpx;
  color: #777;
}

.time {
  line-height: 45rpx;
  color: #777;
}

.icon,
.icon_all {
  position: absolute;
  left: 30rpx;
  top: 26%;
}

.icon_all {
  top: 21%;
}

.img-box1 {
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -65rpx;
  width: 100rpx;
  height: 130rpx;
}

.icon-box2 {
  position: absolute;
  top: 0;
  left: 0;
  right: 30rpx;
  width: 150rpx;
  height: 100rpx;
  line-height: 98rpx;
}

.img-box2 {
  position: absolute;
  right: 0;
  top: 0;
  width: 100rpx;
  height: 90rpx;
}

.btn120 {
  position: absolute;
  right: 30rpx;
  bottom: 30rpx;
  width: 120rpx;
  height: 44rpx;
  line-height: 44rpx;
  text-align: center;
  font-size: 24rpx;
  padding: 0;
}

.btn-bottom {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 20;
  height: 100rpx;
  background-color: #fff;
  border-top: 1rpx solid #d9d9d9;
  box-sizing: border-box;
  display: flex;
  justify-content: space-around;
  align-items: center;
}

.hobby {
  font-size: 28rpx;
  margin: 0 24rpx;
  color: #333333;
  padding: 10rpx 5rpx;
  position: relative;
  z-index: 20;
}

.hobbyGuide {
  width: 100%;
  height: 100%;
  background: #fff;
  position: absolute;
  bottom: 0;
  z-index: 999;
  text-align: center;
  border-radius: 6rpx;
  line-height: 60rpx;
}

.hobbyBox {
  display: flex;
  align-items: center;
}

.image {
  width: 66rpx;
  height: 66rpx;
}

.hobbyGuideCon {
  width: 450rpx;
  height: 250rpx;
  background: #fff;
  position: absolute;
  padding: 40rpx 50rpx 10rpx;
  bottom: 100rpx;
  left: -200rpx;
  z-index: 999;
  border-radius: 6rpx;
  line-height: 60rpx;
}

// .hobbyGuideCon image {
//   width: 238rpx;
//   height: 142rpx;
//   position: absolute;
//   top: -110rpx;
//   left: 20rpx;
//   z-index: 9;
// }

.hobbyGuideCon .arrow {
  width: 200rpx;
  height: 100rpx;
  background: #fff;
  position: absolute;
  transform: rotate(45deg);
  border-radius: 10rpx;
  bottom: 36rpx;
  z-index: -1;
  left: 120rpx;
}

.hobbyGuideConPrompt {
  color: #666666;
}

.iKnow {
  text-align: right;
}

.bodyMask,
.btnBottomMask {
  position: absolute;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  z-index: 10;
  left: 0;
  top: 0;
}

.btnBottomMask {
  top: -1px;
}

.print-express {
  display: inline-block;
  width: 240rpx;
  height: 100rpx;
  line-height: 90rpx;
  padding: 0 20rpx;
  border-top: 1px solid #d9d9d9;
  border-left: 1px solid #d9d9d9;
  background-color: #fff;
  vertical-align: middle;
  box-sizing: border-box;
}

.popup {
  background: rgba(0, 0, 0, 0) !important;
}

.PrinterTotol {
  width: 90%;
  margin: 10px auto;
  background-color: #fff;
  border-radius: 10px;
}

.PrinterTotol .PrinterTotolText {
  display: block;
  border-bottom: 1px solid #d9d9d9;
  padding: 15px 0;
  text-align: center;
  font-size: 15px;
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

.selectExpress {
  position: relative;
  width: 134rpx;
  height: 72rpx;
  display: inline-block;
  vertical-align: middle;
  padding-left: 12rpx;
  border-left: 1px solid #d9d9d9;
  box-sizing: border-box;
}

.express {
  display: inline-block;
  font-size: 28rpx;
  line-height: 70rpx;
  vertical-align: top;
}

.print-img {
  display: inline-block;
  width: 50rpx;
  height: 50rpx;
  margin-right: 12rpx;
  vertical-align: middle;
}

.print-img1 {
  position: absolute;
  top: 50%;
  right: -8rpx;
  margin-top: -8rpx;
  width: 30rpx;
  height: 16rpx;
}

.all {
  display: inline-block;
  vertical-align: middle;
}

.all_box,
._all {
  display: inline-block;
  height: 100%;
  padding-left: 80rpx;
  font-size: 28rpx;
  background-color: #fff;
  vertical-align: middle;
  box-sizing: border-box;
}

._all {
  width: calc(100% - 480rpx);
}

.btn240 {
  display: inline-block;
  min-width: 240rpx;
  height: 80rpx;
  line-height: 80rpx;
  font-size: 32rpx;
  margin-right: 16rpx;
  vertical-align: middle;
  background-color: #0659ee;
}

.btn240::after {
  border: none;
  border-radius: 0;
}

.noAll {
  display: inline-block;
  vertical-align: middle;
  height: 98rpx;
  line-height: 98rpx;
  margin-left: 30rpx;
  color: #999;
}

.isAll {
  color: #0f92f4;
}

.isChecked {
  color: #fff;
  border-color: #0659ee;
  background-color: #0659ee;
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

.btn100 {
  position: fixed;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 30;
  width: 100%;
  height: 100rpx;
  line-height: 100rpx;
  color: #fff;
  border-radius: 0;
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
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 35;
  padding: 0 20rpx;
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
  border-radius: 8rpx;
  background-color: #fff;
  overflow: hidden;
}

.cont_box {
  max-height: 350rpx;
}

.white,
.cont {
  width: 100%;
  height: 80rpx;
  line-height: 78rpx;
  color: #000;
  font-size: 32rpx;
  text-align: center;
}

.cont {
  border-bottom: 1px solid #e6e6e6;
}

.cont_title {
  color: #999;
}

.white {
  margin-bottom: 20rpx;
  border-radius: 8rpx;
  background-color: #fff;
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

.noLoginBox {
  width: 100%;
  height: 100%;
  padding: 250rpx 30rpx 50rpx;
  text-align: center;
  box-sizing: border-box;
}

.loginText {
  color: #999999;
  font-size: 30rpx;
  margin-bottom: 70rpx;
}

.loginBckIco {
  width: 350rpx;
  height: 350rpx;
}

.printConfig {
  padding: 10rpx 20rpx;
  background: #fff;
}

.printConfig .title {
  display: flex;
  justify-content: space-between;
  font-size: 32rpx;
  color: #333;
  border-bottom: 1rpx solid #d9d9d9;
  padding: 30rpx 0;
}

.printConfig .configlist {
  display: flex;
  justify-content: space-between;
  font-size: 28rpx;
  color: #333;
  border-bottom: 1rpx solid #d9d9d9;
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
/* 列表子项的蒙层，用于阻止功能事件 */
.item-mask {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.5);
}
</style>

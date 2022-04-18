<template>
    <block>
        <view class="charge-page">
            <view class="b-color"></view>
            <view class="charge-main">
                <view class="charge-panel">
                    <view class="tab-zone">
                        <view class="tab" data-index="1" @tap.native.stop="onTab">
                            <text :class="activeTabIndex === '1' ? 'active' : ''">面单账号充值</text>
                            <view :class="activeTabIndex === '1' ? 'line active' : 'line'"></view>
                        </view>
                        <view class="tab" data-index="2" @tap.native.stop="onTab">
                            <text  :class="activeTabIndex === '2' ? 'active' : ''">手机号充值</text>
                            <view class="line" :class="activeTabIndex === '2' ? 'line active' : 'line'"></view>
                        </view>
                    </view>
                    <view class="form-zone">
                        <text class="form-title">充值账号</text>
                        <input
                            class="input-cell"
                            v-model="formData.iptValue"
                            :placeholder="formConfig.sheepAccountPlacehodler"
                            @confirm="getSheetList"
                            confirm-type="done"
                        />
                        <!-- <picker bindchange="sheetListChange" bindtap="findSite" range="{{sheetList}}" range-key="label"> -->
                        <view class="sheet-select" @tap="getSheetList">
                            <input class="input-cell sheet-input" :value="formData.sheetLabel" disabled :placeholder="formConfig.sheetValuePlaceholder" />
                           <image class="nomal-right-arrow" src="/static/pages/images/right-arrow.png" />
                        </view>
                        <!-- </picker> -->
                        <view class="buy-content">
                            <view class="title">
                                <text class="buyTitle">购买数量</text>
                                <text class="buyNum">可购买{{ formData.count || 0 }}单/日</text>
                            </view>
                            <view class="sheetSelectList">
                                <text
                                    data-index="1"
                                    data-num="20"
                                    @tap="onSheetNum"
                                    :class="(sheetNumActiveIndex === '1' ? 'active' : '') + ' ' + (formData.maxBuyNum < 20 ? 'disabled' : '')"
                                >
                                    20单
                                </text>
                                <text
                                    data-index="2"
                                    data-num="50"
                                    @tap="onSheetNum"
                                    :class="(sheetNumActiveIndex === '2' ? 'active' : '') + ' ' + (formData.maxBuyNum < 50 ? 'disabled' : '')"
                                >
                                    50单
                                </text>
                                <text
                                    data-index="3"
                                    data-num="80"
                                    @tap="onSheetNum"
                                    :class="(sheetNumActiveIndex === '3' ? 'active' : '') + ' ' + (formData.maxBuyNum < 80 ? 'disabled' : '')"
                                >
                                    80单
                                </text>
                                <text
                                    data-index="4"
                                    data-num="100"
                                    @tap="onSheetNum"
                                    :class="(sheetNumActiveIndex === '4' ? 'active' : '') + ' ' + (formData.maxBuyNum < 100 ? 'disabled' : '')"
                                >
                                    100单
                                </text>
                            </view>
                            <view class="buy-zone">
                                <input
                                    :disabled="formData.maxBuyNum === 0"
                                    class="input-cell"
                                    placeholder="点击输入购买数量"
                                    v-model="formData.buyNum"
                                    @input="onBuyNumInput"
                                    @blur="onBuyNumBlur"
                                />
                                <view class="buy-info">
                                    ¥
                                    <text>{{ sheetActiveItem.sheetPrice }}</text>
                                    元/单
                                </view>
                            </view>
                        </view>
                    </view>
                </view>
                <view class="charge-sub">
                    <view class="buy-history" @tap="onBuyHistory">
                        <text>查看充值记录</text>
                        <image class="nomal-right-arrow" src="/static/pages/images/right-arrow.png" />
                    </view>
                    <view class="agree-protocol">
                        <radio @tap="onAgree" :checked="isAgree" color="#0792F3" />
                        <text @tap="onAgree">同意并接受</text>
                        <text class="protocal" @tap="showAgreement">《快递服务协议》</text>
                    </view>
                </view>
            </view>
            <view class="charge-zone">
                <view class="charge-inner">
                    <view class="charge-text">
                        <view>
                            <text class="payText">需支付</text>
                            <text class="unit">¥</text>
                            <text class="pay-money">{{ calculateMoney.totalPrice }}</text>
                        </view>
                        <view class="see-detail" @tap="showDetail">
                            查看明细
<!--                            <image v-if="!detailVisible" class="nomal-top-arrow" src="/static/pages/images/arrow-top.png"></image> -->
							<uni-icons v-if="!detailVisible" color="#0792F3" type="top" size="16"></uni-icons>
							<uni-icons v-else type="down" color="#0792F3" size="16"></uni-icons>
<!--                            <image v-else class="nomal-top-arrow" src="/static/pages/images/arrow_down.png"></image> -->
                        </view>
                    </view>
                    <button :disabled="!formData.iptValue || !formData.sheetLabel || !formData.buyNum" class="charge-btn" @tap="onCharge">立即充值</button>
                </view>
            </view>
            <view class="mask" @tap="closeTk" v-if="showTk"></view>
            <view class="mask_model" v-if="showTk">
                <view class="mask_tit">
                    <view class="calcelBtn" @tap="closeTk">取消</view>
                    <view class="confirmBtn" @tap="confirmSite">确定</view>
                </view>
                <view class="mask_content">
                    <picker-view indicator-style="height: 50px;" style="width: 100%; height: 200px" :value="value" @change="bindChange">
                        <picker-view-column>
                            <view style="line-height: 50px; text-align: center" v-for="(item, index) in sheetList" :key="item.sheetList">
                                {{ item.companyId }} {{ item.siteName }}({{ item.siteCode }})
                            </view>
                        </picker-view-column>
                    </picker-view>
                </view>
            </view>
        </view>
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
        <van-popup :show="detailVisible" custom-class="popup" position="bottom" @touchmove.native.stop.prevent="touchmove" @close="closeDetail" @click-overlay="closeDetail">
            <view class="detail">
                <view class="detail-header">
                    <text>费用明细</text>
                    <text @tap="closeDetail" class="close-btn">X</text>
                    <!-- <image src="../images/cancel.png"></image> -->
                </view>
                <view class="detail-content">
                    <text class="detail-tips">以下为费用详情</text>
                    <view class="detail-column">
                        <view class="detail-column-left">手续费</view>
                        <view>¥{{ calculateMoney.servicePrice }}</view>
                    </view>
                    <view class="detail-column">
                        <view class="detail-column-left">面单费</view>
                        <view>¥{{ calculateMoney.sheetPrice }}</view>
                    </view>
                </view>
            </view>
        </van-popup>
		<van-popup :show="agreementVisible" customClass="agreementPop" custom-class="popup" position="bottom" @close="closeDetail" @click-overlay="closeDetail">
		    <view class="agreement">
		        <view class="agreement-header">
		            <text>中通电子面单用户充值购买协议</text>
		            <text @tap="closeAgreement" class="agreement-close-btn">确定</text>
		            <!-- <image src="../images/cancel.png"></image> -->
		        </view>
		        <view class="agreement-content">
		            <view class="content-header">【提示条款】</view>
					<view>您在签署或在线点击同意本协议或使用中通快递管家平台之前，<text class="content-weight">请务必审慎阅读、充分理解本协议各条款内容，特别是免除或者限制责任、法律适用和争议解决等以粗体下划线格式特别标识的条款，您应重点阅读。</text></view>
					<view>若您签署或在线点击同意本协议或使用中通快递管家平台充值、购买电子面单服务，即表示您已充分阅读、理解并接受本协议的全部内容，并与中通达成一致。<text class="content-weight">本协议自您签署或点击同意本协议之时或使用中通快递管家平台的行我更新为发生之时（以时间在先者为准）起生效。如您对本协议有任何疑问，或者不同意本协议或其中任何条款约定，请勿签署或点击同意本协议并立即停止使用中通快递管家平台服务。</text></view>
					<view>本协议是您（以下称“用户”或您）与中通快递管家平台（以下简称 “中通快递管家”）之间关于使用中通快递管家购买电子面单号段服务所订立的协议。</view>
					<view class="content-header">1.	定义</view>
					<view>1.1.	中通快递管家，是为用户提供充值购买电子面单、订单管理、打印发货、物流跟踪、售后服务、财务对账等优质服务的服务平台（以下简称“中通快递管家平台”）。</view>
					<view>1.2.	充值服务，是指中通快递管家为用户提供购买电子面单的相应服务（以下简称“充值服务”）。</view>
					<view>1.3.	中通快递股份有限公司，系指依法设立、取得快递业务经营许可证，拥有“中通”、“zto”注册商标，从事快递业务的股份有限公司（以下简称“中通快递”）。</view>
					<view>1.4.	中通快递网点，是指依法设立，经中通快递股份有限公司授权使用“中通”、“zto”注册商标，从事快递业务，自主承担快递服务法律责任的企业法人，是本协议项下实际提供电子面单号段服务的快递营业机构。 </view>
					<view>1.5.	用户，是指注册、登录、使用中通快递管家购买电子面单服务的单位或个人（以下称用户）。</view>
					<view class="content-header">2.	协议内容及变更</view>
					<view>2.1.	本协议内容包括协议正文、附件及所有中通快递已经发布的或将来可能发布的平台规则。<text class="content-weight">所有附件及平台规则均为本协议不可分割的一部分，与协议正文具有同等法律效力。协议正文、附件与平台规则相冲突的，以发布在后的文件为准执行。</text></view>
					<view>2.2.	中通快递可能会不定期的更新本协议内容，您可在中通快递管家软件内页或网页查阅最新版协议条款。更新后的协议条款一旦公布即代替原来的协议条款。协议条款更新后，如您不同意接受，您应停止使用中通快递管家提供的服务。</view>
					<view class="content-header">3.	开通与使用</view>
					<view>3.1.	用户资格</view>
					<view>您确认，您具备中华人民共和国法律规定的与您行为相适应的民事行为能力。<text class="content-weight">若您不具备前述民事行为能力，则您及您的监护人应依照法律规定承担因此导致的一切后果。</text></view>
					<view>3.2.	信息管理</view>
					<view>3.2.1.	在使用中通快递管家平台时，您应当按照系统页面的提示准确完整地提供您的信息（包括但不限于您的联系电话、电子邮件地址等）。如前述信息发生变更，您应当及时提供最新、真实、完整的信息，以便中通快递或其他用户与您联系。</view>
					<view>3.2.2.	<text class="content-weight">您了解并同意，您有义务保持您提供信息的真实性及有效性，如中通快递按您提供的信息与您联系未果、您未按中通快递要求及时提供信息、您提供的信息不实或失效的，中通快递将按照平台规则处理，同时您应承担因此给您自身、他人及中通快递造成的全部损失与不利后果。</text></view>
					<view>3.3.	账户安全</view>
					<view>3.3.1.	您的账户（包括账户名、密码等，下同）由您自行设置并由您保管，中通快递在任何时候均不会主动要求您提供账户，请您务必妥善保管账户。<text class="content-weight">因您主动泄露、保管不当而泄露或遭受他人攻击、诈骗等行为导致的损失及后果，中通快递不承担任何责任。</text></view>
					<view>3.3.2.	<text class="content-weight">您应当对您账户项下的所有行为结果（包括但不限于在线签署的各类协议、充值、支付电子面单款项等）负责。</text></view>
					<view>3.3.3.	如发现任何未经授权使用您账户或其他可能导致您的账户遭窃、遗失的情况，建议您立即通知中通快递，并授权中通快递将该信息同步给中通快递的关联公司或合作方。<text class="content-weight">您理解中通快递对您的任何请求采取行动均需要合理时间，除中通快递存在过错外，中通快递对在采取行动前已经产生的后果不承担任何责任。</text></view>
					<view>3.4.	账户权限</view>
					<view><text class="content-weight">如您用以登录中通快递管家平台的账户暂时或永久无法使用的，您可能同时无法使用中通快递管家平台，直至您的相应账户恢复正常使用。</text></view>
					<view class="content-header">4.	中通快递管家平台服务及规范</view>
					<view>4.1.	中通快递是提供快递管家平台服务的运营者，为中通快递网点与用户提供交易所需的技术服务，<text class="content-weight">并未参与实际交易，实际交易主体为对应网点和用户，故使用面单充值或购买服务时发生的一切法律均与中通快递管家平台无关。</text></view>
					<view>4.2.	用户在使用充值服务及/或购买服务时，应根据中通快递管家操作界面提示，确认自己的账号并选择相关操作选项。使用充值服务或购买服务时，用户应确保用户是该充值及购买账号的权利人，可合法、有效使用该账号且未侵犯任何第三方合法权益，否则因此造成充值或购买账户实际所有人损失的，用户应单独负责解决由此产生的纠纷并承担全部法律责任。</view>
					<view>4.3.	用户在充值购买电子面单服务时，应仔细核对中通快递管家账号名称、充值电子面单账号、合作网点名称、电子面单费用、通道服务费等具体信息，并在核对后及时支付对应的费用，中通快递管家将在合作网点的电子面单余额中扣除用户已购买的电子面单数量，如合作网点电子面单数量不足的，应及时补足，否则用户有可能出现充值失败等情况。</view>
					<view>4.4.	用户在快递管家平台充值购买电子面单号段实际为预付款，实际发货时应与对应网点签订快递服务合同，由对应网点实际提供对应电子面单号段的快递服务，用户应及时支付快递服务费，如对应网点经营不善倒闭、破产、跑路导致无法继续提供快递服务的，由用户自行找对应网点解决。</view>
					<view>4.5.	用户购买电子面单后仅限于用户自行使用，不得转卖、转借电子面单号段给他人使用，否则中通快递网点有权拒绝提供对应电子面单号段的快递服务。</view>
					<view>4.6.	<text class="content-weight">如果因中通快递管家平台系统故障导致的充值/购买结果处理错误，中通快递都有权在以中通快递管家平台公告或其他合理方式通知用户后纠正该错误。如果该措施导致用户实际充值购买的电子面单数量少于用户应获得的电子面单数量，则用户有权通知中通快递。中通快递在调查及确认该处理错误后会尽快将差额补足至用户的账户中，或进行线下退款处理。如果该错误导致用户实际收到的“电子面单”数量多于用户应获得的“电子面单”，则无论错误的性质和原因如何，中通快递有权从用户的账户中直接扣除多得的“电子面单”数量。</text></view>
					<view>4.7.	用户后买电子面单服务后，除法律规定的情形及本协议另有约定外，中通快递管家不予退还已收取的费用，亦不会就账户内的“电子面单”余额提供任何退还或逆向兑换（即“电子面单”兑换为人民币或其他货币）服务，如需退还已购买的电子面单费用的可找对应网点协商退款。</view>
					<view>4.8.	用户可在中通快递管家 “基础设置-充值记录”页面查看其“电子面单”的充值订单情况。如用户对上述记录有异议，应立即向中通快递提出，中通快递调查核对后确有错误的，将予以更正。否则用户同意中通快递管家上的充值记录将作为“电子面单”充值情况的唯一有效依据。</view>
					<view>4.9.	<text class="content-weight">因用户自身的原因导致中通快递管家无法提供充值服务 /购买服务时发生任何错误而产生的任何损失，由用户自行负责，中通快递管家不提供退、换服务，亦不会作出任何补偿或赔偿，包括但不限于：</text></view>
					<view><text class="content-weight">（1） 用户未按照本协议或中通快递管家不时公布和更新的规则进行充值服务/购买服务操作；</text></view>
					<view><text class="content-weight">（2） 因用户的账号失效、丢失、被封停；</text></view>
					<view><text class="content-weight">（3） 因用户自身输入账号错误、操作不当等因素造成充错账号、错选购买种类、错选购买金额；</text></view>
					<view><text class="content-weight">（4） 因用户绑定的第三方支付账户之原因导致的损失，包括但不限于第三方支付账户被冻结、查封等；</text></view>
					<view><text class="content-weight">（5） 因用户设置或保管密码不当导致的财产损失；</text></view>
					<view><text class="content-weight">（6） 因用户个人的故意或重大过失所造成的财产损失。</text></view>
					<view>4.10.	本充值服务/购买服务交易主体为对应交易中的网点，故若有开票需求，需联系对应网点，中通快递管家不提供相关服务。</view>
					<view>4.11.	费用与结算</view>
					<view>4.11.1.	用户应通过在线支付电子面单费用，中通快递与第三方支付机构就本协议项下的费用结算方案，分别提供技术服务和支付相关服务。第三方支付机构将受网点或用户委托，代网点或用户收取或支付服务费用的资金转移服务。</view>
					<view>4.11.2.	用户支付完成后，对应用户资金将进入平台账户 ，面单发放成功后，系统会通知第三方支付机构将平台账户资金划拨至网点对应结算账号，整个交易过程中，资金并未经过中通资金账户。</view>
					<view>4.11.3.	网点应依据中通快递平台及第三方支付机构的要求，应依据平台及支付服务机构的要求，为售卖电子面单开设相应账户，并同意相关开户协议和支付服务协议。</view>
					<view>4.11.4.	用户在平台充值成功后，对应款项包含通道服务费和电子面单款项由第三方支付机构直接支付至对应网点的平台账户中，所涉通道服务费由第三方支付机构收取，网点可自行选择由网点或者用户承担通道服务费。</view>
					<view>4.11.5.	中通快递向网点、用户提供的服务目前是免费的。<text class="content-weight">如未来中通快递向网点收取合理费用的，中通快递将通过本协议约定的通知方式，以合理的期限提前通知网点，确保网点享有选择是否继续使用服务的权利；如中通快递对服务费率做出调整的，也将按照前述约定履行通知义务并保障网点的选择权。</text></view>
					<view>4.11.6.	如中通快递现在或将来向网点或用户收取服务费等费用的，网点或用户应授权中通快递及/或其相关合作方自系统设置的账户资金中扣划该等费用。</view>
					<view>4.11.7.	本协议项下各项费用以中通快递管家平台统计和最终确认的数据为准，充值、提现流程等按照中通快递管家平台系统、平台规则要求处理，收款账户以用户或网点在平台填写为准。</view>
					<view class="content-header">5.	用户的违约及处理</view>
					<view>5.1.	<text class="content-weight">如用户实施了下列行为之一，中通快递及其关联公司有权按照5.2条约定处理：</text></view>
					<view><text class="content-weight">（1） 以营利为目的为自己或他人获得充值服务及/或购买服务的；</text></view>
					<view><text class="content-weight">（2） 将通过充值服务或购买服务获得的任何内容用于转卖、借用或本协议约定之外用途的；</text></view>
					<view><text class="content-weight">（3） 用户虚假发货、逾期或拒绝支付快递服务费的；</text></view>
					<view><text class="content-weight">（4） 盗用他人中通快递管家账号进行充值服务及或购买或使用的；</text></view>
					<view><text class="content-weight">（5） 以任何系统故障、漏洞、机器人软件、蜘蛛软件、爬虫软件、刷屏软件或其它非正规方式获得充值服务及/或购买服务的；</text></view>
					<view><text class="content-weight">（6） 其他通过不正当手段或以违反诚实信用原则的行为获得充值服务及/或购买服务的。</text></view>
					<view>5.2.	<text class="content-weight">中通快递及其关联公司有完全的权利在不通知用户的情况下，视严重情况，对用户同时采取以下单项或多项措施进行处罚，同时中通快递及其关联公司无须给予用户任何补偿和退费、不予返还用户购买“电子面单”所支付的对价，由此产生的责任由用户自行独立承担。因此给中通快递及其关联公司或第三方造成损失的，用户应负责全额赔偿（包括但不限于赔偿金、罚金、和解费、诉讼仲裁费、合理的律师费支出等）。</text></view>
					<view><text class="content-weight">（1） 暂停或终止提供全部或部分中通快递管家服务；</text></view>
					<view><text class="content-weight">（2） 暂时限制或永久封禁相关用户中通快递管家账号、中通电子面单账号；</text></view>
					<view><text class="content-weight">（3） 对相关用户中通快递管家账户或对应相关中通电子面单账号中全部或部分的电子面单余额进行冻结或清空。</text></view>
					<view>5.3.	争议处理</view>
					<view>5.3.1.	<text class="content-weight">您在使用中通快递管家平台过程中与其他用户发生争议的，您与争议相对方应自行通过协商、调解、仲裁、诉讼等途径依法解决，或者申请中通快递介入调处。</text></view>
					<view>5.3.2.	<text class="content-weight">您或争议相对方任一方申请中通快递介入调处的，则中通快递将作为独立的第三方，根据其所调查了解到的争议事实并依据平台规则作出调处决定。</text></view>
					<view>5.3.3.	如您或争议相对方任一方对中通快递的调处决定不满意，仍有权采取其他争议处理途径解决争议，但<text class="content-weight">通过其他争议处理途径未取得终局决定之前，您与争议相对方仍应先行履行调处决定。</text></view>
					<view>5.4.	责任限制</view>
					<view>5.4.1.	您理解并同意，在争议调处中，中通快递并非专业人士，仅能以普通人的认知水平对您或争议相对方提交的材料进行鉴别、对争议事实等做出判断。因此，<text class="content-weight">除恶意所致外，中通快递对争议调处决定免责，如您因此遭受损失，您同意自行向受益人或致损方索赔。</text></view>
					<view>5.4.2.	<text class="content-weight">中通快递将按“现状”和“可得到”的状态向您提供中通快递管家平台服务，中通快递按照法律规定保障平台的正常运作，但不对由于信息网络设备维护、连接故障，电脑、通讯或其他系统的故障，电力故障，罢工，暴乱，起义，骚乱，生产力或生产资料不足，火灾，洪水，风暴，爆炸，不可抗力，战争，政府行为，司法行政机关的命令或因第三方原因而给您造成的损害结果承担责任。</text></view>
					<view>5.4.3.	您使用第三方提供的与中通快递管家平台相关的任何服务时，请您自行与第三方就相关权利义务进行明确约定。<text class="content-weight">中通快递不对您与第三方之间的纠纷承担任何责任。</text></view>
					<view class="content-header">6.	协议的终止</view>
					<view>6.1.	终止的情形</view>
					<view>6.1.1.	通知解除：协议任何一方均可以提前十五（15）日书面通知的方式解除本协议。</view>
					<view>6.1.2.<text class="content-weight">	中通快递单方解除权：如您违反本协议中的任何约定、承诺、保证或任何平台规则，中通快递都有权立刻解除本协议，并按照本协议约定或平台规则规定对您进行违约处理。</text></view>
					<view>6.1.3.	<text class="content-weight">如您连续满九十（90）天未登录中通快递管家平台的，中通快递有权解除本协议。</text></view>
					<view>6.1.4.	<text class="content-weight">如非因中通快递的原因，您未能按本协议约定按期全额支付相关款项或费用的，中通快递有权解除本协议。</text></view>
					<view>6.1.5.	本协议约定的其他终止条件发生或实现，导致本协议终止。</view>
					<view>6.2.	终止后事项</view>
					<view>6.2.1.	<text class="content-weight">自本协议终止之日起，中通快递将关闭您在中通快递管家平台的账户权限，停止提供服务，您将无法登录中通快递管家平台。</text></view>
					<view>6.2.2.	<text class="content-weight">本协议终止后，中通快递有权保留您的注册信息及交易行为记录等数据，但中通快递没有保存这些数据的义务，亦不承担向您或任何第三方提供任何数据信息的义务，也不就协议终止向您或任何第三方承担责任，但法律另有规定的除外。</text></view>
					<view>6.2.3.	<text class="content-weight">本协议终止后，协议有效期内已经执行的部分仍应按照实际履行情况及本协议约定进行，对于您过往的违约行为，中通快递仍可依据本协议向您追究违约责任。</text></view>
					<view class="content-header">7.	用户信息保护、授权及使用</view>
					<view>7.1.	个人信息的保护</view>
					<view>中通快递非常重视用户个人信息的保护，在您使用中通快递管家平台时，<text class="content-weight">您同意中通快递按照相关法律法规之规定、本协议约定以及公布在中通快递平台或中通快递管家平台的隐私政策收集、存储、使用、披露和保护您的个人信息。</text></view>
					<view class="content-header">8.	法律适用与管辖</view>
					<view>8.1.	本协议的订立、履行、解释、变更及争议解决均适用<text class="content-weight">中华人民共和国法律（为避免歧义，不包含冲突法规则及港、澳、台地区法律）。</text></view>
					<view>8.2.	对于因本协议产生的或者与本协议有关的争议，应友好协商解决，协商不成的，协议任一方均可向<text class="content-weight">中通快递住所地人民法院</text>提起诉讼。</view>
					<view class="content-header">9.	其他</view>
					<view>9.1.	<text class="content-weight">如果根据适用的法律认定本协议中的任何条款或者任何条款中的任何部分无效、违法或者不具有可执行性，这种无效、违法或者不具有可执行不影响本协议中的任何其他条款或者这些条款中的任何其他部分的效力。</text></view>
		        </view>
				<view class="agree-agreement">
					<button class="agree-agreement-btn" @tap="agreeAgreement">同意协议内容</button>
				</view>
		    </view>
		</van-popup>
    </block>
</template>

<script>
import vanPopup from '../../../../components/popup/index';
// pages/buySheet/buySheet.js
//
import { debounce } from '../../../../utils/util';
import {
    getSheetListApi,
    getPayPriceApi,
    createMiniOrderApi,
    toPayApi,
	cancelOrderApi,
    getCustomerUserInfo,
    wxGetUserInfo,
    setBuriedPoint,
    miniappLogin,
    login,
    wxLogin
} from '../../../../utils/service'; // 配置信息
const app = getApp()
const chargeConfig = {
    // 面单账号充值
    sheet: {
        sheepAccountPlacehodler: '请输入要充值的电子面单账号',
        sheetValuePlaceholder: '请选择网点名称及ID'
    },
    // 手机号充值
    phone: {
        sheepAccountPlacehodler: '请输入要充值的手机号',
        sheetValuePlaceholder: '请选择电子面单账号'
    }
};
export default {
    components: {
        vanPopup
    },
    data() {
        return {
			agreementVisible: false,
            sheetNumActiveIndex: '0',

            // 购买数量当前激活索引
            activeTabIndex: '1',

            // tab类型：1，面单充值  2.手机充值
            sheetActiveItem: {
                sheetPrice: ''
            },

            // 当前选中的面单数据
            isAgree: false,

            detailVisible: false,

            formConfig: {
                sheepAccountPlacehodler: '请输入要充值的电子面单账号',
                sheetValuePlaceholder: '请选择网点名称及ID'
            },

            formData: {
                iptValue: '',
                // 面单or手机号
                sheetLabel: '',
                // 面单label
                maxBuyNum: 0,
                // 今日还可以购买数量
                buyNum: '',
				// 购买数量
				count: 0,
                // 每日购买限额
                payMoney: 0 // 支付金额
            },

            calculateMoney: {
                totalPrice: 0,
                sheetPrice: 0,
                servicePrice: 0,
                transFeePayerType: null
            },
			orderNo: '',
            sheetIndex: 0,
            sheetList: [],
            showTk: false,
            changeSite: [0],
            authVisible: false,
            needLogin: false,
            value: ''
        };
    },
    /**
     * Lifecycle function--Called when page load
     */
    onLoad: async function (options) {
        // 进入购买面单页面
        // 获取是否开启登录模式
        const { status } = await this.isNeedLoginHandler();
        console.log('获取是否开启登录模式', status);

        if (status) {
            // 登录逻辑
        }
    },
    /**
     * Lifecycle function--Called when page is initially rendered
     */
    onReady: function () {
        console.log('buySheet-onReady');
    },
    /**
     * Lifecycle function--Called when page show
     */
    onShow: function () {
		this.orderNo = ''
        this.onShowClone3389();
    },
    /**
     * Lifecycle function--Called when page hide
     */
    onHide: function () {},
    /**
     * Lifecycle function--Called when page unload
     */
    onUnload: function () {},
    /**
     * Page event handler function--Called when user drop down
     */
    onPullDownRefresh: function () {},
    /**
     * Called when page reach bottom
     */
    onReachBottom: function () {},
    /**
     * Called when user click on the top right corner to share
     */
    onShareAppMessage: function () {},
    methods: {
		agreeAgreement() {
			this.isAgree = true
			this.agreementVisible = false
		},
		showAgreement() {
			this.agreementVisible = true
		},
		closeAgreement() {
			this.agreementVisible = false
		},
        /**
         * Lifecycle function--Called when page show
         */
        onShowClone3389: function () {
            console.log('buySheet-onShow');
            this.handleUserAuth();
			// if (this.formData.iptValue) {
			// 	this.getSheetList()
			// }
        },

        bindChange(e) {
            const val = e.detail.value;
            console.log(val);
            this.setData({
                changeSite: val
            });
        },

        closeTk: function () {
            this.setData({
                showTk: false
            });
        },

        confirmSite: function () {
            var siteList = this.sheetList;
            var index = this.changeSite[0];
            this.setData({
                'formData.sheetLabel': siteList.length > 0 ? siteList[index].companyId + ' ' + siteList[index].siteName + '(' + siteList[index].siteCode + ')' : '',
                'formData.maxBuyNum': siteList.length > 0 ? siteList[index].remainCount : '',
				'formData.count': siteList.length > 0 ? siteList[index].count : '',
				'formData.buyNum': '',
                sheetActiveItem: siteList.length > 0 ? siteList[index] : '',
				sheetNumActiveIndex: '',
                showTk: false,
				calculateMoney: {
					totalPrice: 0,
					sheetPrice: 0,
					servicePrice: 0,
					transFeePayerType: null
				}
            });
            console.log(this.list);
        },
        isNeedLoginHandler: function () {
            return new Promise((resolve) => {
                setTimeout(() => {
                    resolve({
                        status: false
                    });
                }, 3000);
            });
        },

        onAgree: function () {
            this.setData({
                isAgree: true
            });
        },

        initConfig(index) {
            const config = index === '1' ? chargeConfig.sheet : chargeConfig.phone;
            this.setData({
                formConfig: config
            });
        },

        initData() {
            this.setData({
                formData: {
					iptValue: '',
					// 面单or手机号
					sheetLabel: '',
					// 面单label
					maxBuyNum: 0,
					// 今日还可以购买数量
					buyNum: '',
					// 购买数量
					count: 0,
					// 每日购买限额
					payMoney: 0 // 支付金额
                }
            });
			this.sheetActiveItem = {}
			this.calculateMoney = {
			    totalPrice: 0,
			    sheetPrice: 0,
			    servicePrice: 0,
			    transFeePayerType: null
			}
            this.setData({
                sheetIndex: 0,
                sheetList: []
            });
        },

        // 充值
        async onCharge() {
            const sheet = this.sheetActiveItem;
            const formData = this.formData; // 判断可买的最大单数
			const that = this
            if (formData.buyNum * 1 > sheet.remainCount) {
                uni.showToast({
                    title: `购买数量已达上限，今日还可购买${sheet.remainCount}单，请重新选择购买数量`,
                    icon: 'none',
                    mask: true
                });
                return;
            }

            if (!this.formData.buyNum) {
                uni.showToast({
                    title: `请输入购买数量`,
                    icon: 'none',
                    mask: true
                });
                return;
            }
            if (!this.isAgree) {
                uni.showToast({
                    title: `请先勾选快递服务协议`,
                    icon: 'none',
                    mask: true
                });
                return;
            }
			if (!sheet.realName) {
				uni.showModal({
				    title: '',
				    content: '电子面单未实名，请实名后充值',
				    showCancel: false,
				    cancelColor: '#333333',
				    confirmColor: '#3B95FA'
				});
				return;
			}
            const params = {}; // 查询入参

            params.qunantity = this.calculateMoney.qunantity;
            params.companyId = this.sheetActiveItem.companyId;
            params.expressNo = this.sheetActiveItem.expressNo || 'ZTO';
            params.siteCode = this.sheetActiveItem.siteCode;
            params.price = Math.round(this.sheetActiveItem.sheetPrice * 100);
            params.payFee = Math.round(this.calculateMoney.sheetPrice * 100);
            params.serviceAmount = Math.round(this.calculateMoney.servicePrice * 100);
            params.totalFee = Math.round(this.calculateMoney.totalPrice * 100);
            params.transFeePayerType = this.sheetActiveItem.transFeePayerType;
            uni.showLoading({
                title: '下单中...',
                mask: true
            });
			const res = await createMiniOrderApi(params);
			try {
			    if (res.status) {
					this.orderNo = res.result
			        const payRes = await toPayApi({
			            orderNo: res.result
			        });
			        uni.hideLoading();
			        try {
			            if (payRes.status) {
			                uni.requestPayment({
			                    timeStamp: payRes.result.timeStamp,
			                    nonceStr: payRes.result.nonceStr,
			                    package: payRes.result.prepayId,
			                    signType: payRes.result.signType,
			                    paySign: payRes.result.paySign,
			
			                    success(res) {
									that.orderNo = ''
			                        uni.showToast({
			                            title: `充值成功`,
			                            icon: 'none',
			                            mask: true
			                        });
			                    },
			
			                    fail(res) {
									that.cancelOrder()
			                        console.log(res);
			                    }
			                });
			            } else{
							this.cancelOrder()
							uni.showModal({
							    title: '',
							    content: payRes.message,
							    showCancel: false,
							    cancelColor: '#333333',
							    confirmColor: '#3B95FA'
							});
						}
			        } catch (e) {
			            console.log('唤起支付失败：', e);
			        }
			    } else {
			        uni.hideLoading();
			        uni.showModal({
			            title: '',
			            content: res.message,
			            showCancel: false,
			            cancelColor: '#333333',
			            confirmColor: '#3B95FA'
			        });
			    }
			} catch (e) {
			    uni.hideLoading();
			    console.log('下单失败：', e);
			} 
            // wx.showToast({
            //   title: `跳转充值`,
            //   icon: 'none',
            //   mask: true
            // })
        },
		// 取消订单
		async cancelOrder() {
			const calcelData = await cancelOrderApi({
				 orderNo: this.orderNo
			})
			this.orderNo = ''
		},
        changeTabActive(index) {
            this.setData({
                activeTabIndex: index
            });
        },

        onTab(event) {
            const currentTarget = event.currentTarget;
            const index = currentTarget.dataset.index; // 切换tab样式

            this.changeTabActive(index); // 切换配置

            this.initConfig(index); // 重置数据

            this.initData();
        },

        async getSheetList(e) {
			this.sheetList = []
			this.formData.sheetLabel = ''
			this.formData.maxBuyNum = 0
			this.sheetActiveItem = {}
			this.formData.buyNum = ''
			this.sheetNumActiveIndex = ''
			this.calculateMoney = {
			    totalPrice: 0,
			    sheetPrice: 0,
			    servicePrice: 0,
			    transFeePayerType: null
			}
			if (!this.formData.iptValue) {
				if (this.activeTabIndex === '1') {
				    // 面单账号充值
				   uni.showToast({
				       title: `请输入面单账号`,
				       icon: 'none',
				       mask: true
				   });
				   return false
				} else {
				    // 手机号充值
				   uni.showToast({
				       title: `请输入手机号`,
				       icon: 'none',
				       mask: true
				   });
				   return false
				}
				
			}
            const params = {}; // 查询入参

            if (this.activeTabIndex === '1') {
                // 面单账号充值
                params.companyId = this.formData.iptValue;
            } else {
                // 手机号充值
                params.phone = this.formData.iptValue;
            }

            const res = await getSheetListApi(params);

            try {
                if (res.status) {
					const canList = res.result.filter((item) => item.sheetType === 1)
					console.log(canList)
                    const list = canList.map((item) => {
                        return {
                            value: item.companyId,
                            // 电子面单号
                            label: item.siteName,
                            // 电子面单网点名
                            ...item
                        };
                    });
					console.log(list)
					if (list.length === 1) {
						this.$nextTick(() => {
							this.sheetList = list
							this.formData.sheetLabel = list[0].companyId + ' ' + list[0].siteName + '(' + list[0].siteCode + ')'
							this.formData.maxBuyNum = list[0].remainCount
							this.formData.count = list[0].count
							this.sheetActiveItem = list[0]
							this.showTk = false
						});
					} else {
						this.$nextTick(() => {
							this.sheetList = list
							this.showTk = true
						});
					}
                    
                } else {
                    this.setData({
                        sheetList: []
                    });
                    uni.showModal({
                        title: '',
                        content: res.message,
                        showCancel: false,
                        cancelColor: '#333333',
                        confirmColor: '#3B95FA'
                    });
                }
            } catch (e) {
                console.log('获取电子面单网点失败：', e);
            }
        },

        // 计算需要支付的钱
        async calculatePayMoney(buyNum) {
            const sheet = this.sheetActiveItem; // 查询需要支付的金额

            const res = await getPayPriceApi({
                payType: 2,
                companyId: sheet.companyId,
                // 电子面单号
                siteCode: sheet.siteCode,
                // 电子面单网点编号
                quantity: buyNum // 购买数量
            });

            if (res.status) {
                // 赋值支付金额
                this.setData({
                    calculateMoney: res.result
                });
            }
        },

        onBuyNumBlur(e) {
            const sheet = this.sheetActiveItem;
			console.log(this.sheetActiveItem)
            const currentValue = e.detail.value; // 判断可买的最大单数
			if (currentValue * 1 < sheet.minBuyCount) {
                uni.showToast({
                    title: `购买数量最低为${sheet.minBuyCount}单，请重新输入购买数量`,
                    icon: 'none',
                    mask: true
                });
                return;
            }
            if (currentValue * 1 > sheet.remainCount) {
                uni.showToast({
                    title: `购买数量已达上限，今日还可购买${sheet.remainCount}单，请重新选择购买数量`,
                    icon: 'none',
                    mask: true
                });
                return;
            }

            console.log(this.formData); // 计算金额

            this.calculatePayMoney(currentValue);
        },

        // 购买数量输入框事件
        onBuyNumInput(e) {
            const value = e.detail.value;
            const buyNumArr = ['20', '50', '80', '100'];
            const index = buyNumArr.findIndex((item) => item === value);
            this.setData({
                'formData.buyNum': value
            });

            if (typeof index !== 'undefined') {
                this.setData({
                    sheetNumActiveIndex: String(index + 1)
                });
            }
        },

        // 购买数量点击事件
        onSheetNum(e) {
            const num = e.target.dataset.num;
            const index = e.target.dataset.index; // 当前选中的可购买数是否满足

            if (num > (this.sheetActiveItem.remainCount || 0)) {
                return false;
            } // 更新当前态

            this.setData({
                sheetNumActiveIndex: index
            }); // 更新购买数量

            this.setData({
                'formData.buyNum': num
            }); // 计算金额

            this.calculatePayMoney(num);
        },

        // 账号输入事件
        onInputAccount: function (e) {
            // 获取面单数据
            this.setData({
                'formData.iptValue': e.detail.value
            }); // this.getSheetList(e)
        },

        // 查看明细
        showDetail: function (e) {
            this.setData({
                detailVisible: true
            });
        },

        // 关闭明细
        closeDetail: function (e) {
            this.setData({
                detailVisible: false
            });
        },

        sheetListChange: function (e) {
            const activeIndex = e.detail.value;
            const activeSheet = this.sheetList[activeIndex];
            console.log('activeSheet', activeSheet); // 更新select显示值

            this.setData({
                'formData.sheetLabel': activeSheet.label
            }); // 更新今日还可以购买数量

            this.setData({
                'formData.maxBuyNum': activeSheet.remainCount
            }); // 缓存当前选中面单数据

            this.setData({
                sheetActiveItem: activeSheet
            });
        },

        /**
         * 判断登录授权
         */
        handleUserAuth: function () {

            if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                wxGetUserInfo().then((res) => {
                    if (!res) {
                        this.setData({
                            authVisible: true
                        });
                        return false;
                    } else {
                        if (!app.globalData.store.getters.mobile || !app.globalData.store.getters.userInfo) {
                            wxLogin()
                                .then((res) => miniappLogin(res))
                                .then((res) => {
                                    console.log(res);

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
                                    } else {
                                        // this.setData({
                                        //   needLogin: true
                                        // })
                                        console.log(app.globalData.store.getters);
                                        return true;
                                    }
                                });
                        } else {
                            return true;
                        }
                    }
                });
                return false;
            }

            return true;
        },

        /**
         * 获取用户信息
         */
        getUserInfo: function (e) {
            if (e.detail.errMsg == 'getUserInfo:fail auth deny') {
                uni.hideLoading();
                this.closeAuthPopup();
                console.log('用户拒绝授权');
                return;
            } //登录

            login().then(() => {
                this.onShowClone3389({});
                wxGetUserInfo().then(() => {
                    this.onShowClone3389({});
                });
                this.setData({
                    needLogin: true
                });
                this.closeAuthPopup(); // 数据埋点

                let params = {
                    eventId: '00002'
                };
                setBuriedPoint(params);
            });
        },

        /**
         * 关闭授权弹窗
         */
        closeAuthPopup: function () {
            this.setData({
                authVisible: false
            });
        },

        onBuyHistory: function () {
            console.log('onBuyHistory');

            if (!this.handleUserAuth()) {
                return;
            }

            uni.navigateTo({
                url: '/pagesPackage/center/page/bugSheetHistory/bugSheetHistory'
            });
        },

        touchmove() {
            console.log('占位：函数 touchmove 未声明');
        }
    }
};
</script>
<style lang="scss">
	.agreement {
		position: relative;
		view {
			padding-bottom: 18rpx;
		}
		.agreement-header {
			font-size: 32rpx;
			font-weight: 500;
			color: #333333;
			text-align: center;
			padding: 26rpx 0;
			border-bottom: 2rpx solid rgba(0, 0, 0, 0.1);
			.agreement-close-btn {
				position: absolute;
				top: 26rpx;
				right: 34rpx;
				font-size: 16px;
				font-weight: 400;
				color: #0EC365;
			}
		}
		.agreement-content {
			height: 740rpx;
			overflow-y: auto;
			padding: 32rpx 20rpx;
			color: #333333;
			font-size: 28rpx;
			.content-header {
				font-weight: 500;
			}
			.content-weight {
				font-weight: bold;
				text-decoration: underline;
			}
		}
		.agree-agreement {
			padding: 40rpx 20rpx;
			.agree-agreement-btn {
				width: 100%;
				border-radius: 8rpx;
				background: #0792F3;
				height: 80rpx;
				font-size: 34rpx;
				font-weight: 400;
				color: rgba(255, 255, 255, 0.9);
			}
		}
	}
.charge-page {
    font-size: 32rpx;
    color: #333;
}
.input-cell {
    padding: 0.4rem;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.1);
    font-size: 28rpx;
}
.b-color {
    background: #3995f9;
    height: 6rem;
}
.charge-main {
    position: relative;
    top: -6rem;
    padding: 1rem 0.4rem;
}
.charge-zone {
    display: flex;
    justify-content: flex-end;
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 0.4rem 0.6rem;
    background: #fff;
}

.detail {
    background-color: #fff;
}
.close-btn {
    width: 32rpx;
    height: 32rpx;
    position: absolute;
    right: 40rpx;
    top: 32rpx;
    color: #999999;
}

.detail-header {
    text-align: center;
    position: relative;
    font-size: 32rpx;
    padding: 32rpx 0 0 0;
    font-weight: 500;
    color: #333333;
}
.detail-content {
    padding-left: 20rpx;
}
.detail-tips {
    font-weight: 400;
    color: #999999;
    font-size: 24rpx;
}
.detail-column {
    padding: 32rpx 40rpx 32rpx 0;
    border-bottom: 2rpx solid #e6e6e6;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 26rpx;
    color: #333333;
    font-weight: 400;
}
.charge-inner {
    display: flex;
    align-items: center;
}
.charge-text {
    margin-right: 20rpx;
	.payText {
		font-weight: 400;
		color: #333333;
		font-size: 24rpx;
	}
	.unit {
		padding-left: 10rpx;
		color: #0792F3;
		font-size: 24rpx;
		font-weight: 500;
	}
	.pay-money {
	    font-size: 36rpx;
	    color: #0792F3;
	    font-weight: 500;
	}
}
.charge-panel {
    background: #fff;
    border-radius: 16rpx;
	box-shadow: 0px 4rpx 24rpx 0px rgba(0, 0, 0, 0.1);
}
.nomal-right-arrow {
    width: 15rpx;
    height: 25rpx;
}
.nomal-top-arrow {
    width: 60rpx;
    height: 60rpx;
}

.buy-content {
    padding: 1rem 0;
}
.buy-content .title {
    display: flex;
    justify-content: space-between;
    margin-bottom: 0.6rem;
}
.sheetSelectList {
    display: flex;
    justify-content: space-between;
}
.sheetSelectList text {
    width: 4rem;
    padding: 0.4rem 0;
    font-size: 28rpx;
    color: #333333;
    text-align: center;
    background: #f4f5f6;
    border-radius: 0.2rem;
}
.sheetSelectList text.active {
    background: #3995f9;
    color: #fff;
}
.sheetSelectList text.disabled {
    background: #ccc;
    color: #fff;
}
.buy-zone {
    position: relative;
    margin-top: 1rem;
}
.buy-zone input {
    flex: 1;
    padding-right: 6rem;
}
.buyTitle {
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
}
.buyNum {
    color: #999999;
    font-size: 28rpx;
}
.tab-zone {
    display: flex;
    background: #f2f6fa;
    border-top-left-radius: 0.4rem;
    border-top-right-radius: 0.4rem;
}
.tab {
    width: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
}
.tab text {
    display: block;
    padding: 0.6rem 0;
	font-size: 32rpx;
	font-weight: 400;
	color: #0A1D30;
}
.tab text.active {
	color: #3995F9;
}
.tab .line {
    width: 30%;
    height: 0.2rem;
    background: transparent;
    border-radius: 0.2rem;
}
.tab .line.active {
    background: #3995f9;
}
.form-zone {
    padding: 1rem 40rpx 0;
}
.form-title {
    display: block;
    font-size: 32rpx;
    font-weight: 500;
    color: #333333;
    padding-bottom: 0.4rem;
}
.sheet-select {
    position: relative;
}
.sheet-select .nomal-right-arrow {
    position: absolute;
    right: 10rpx;
    top: 40%;
	height: 30rpx;
    transform: rotate(90deg);
}
.sheet-input {
    padding: 0.4rem 2rem 0.4rem 0.4rem;
}
.buy-info {
    position: absolute;
    top: 50%;
    right: 1rem;
    transform: translateY(-50%);
    font-size: 14px;
}
.buy-history {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 32rpx 40rpx;
    background-color: #e8eff7;
    border-radius: 0 0 16rpx 16rpx;
    font-size: 28rpx;
    color: #333333;
}
.agree-protocol {
    font-size: 12px;
    display: flex;
    align-items: center;
    padding: 0.6rem 0;
    color: #ccc;
}
.agree-protocol radio {
    transform: scale(0.6);
}
.protocal {
    color: #0792f3;
}
.see-detail {
    display: flex;
    align-items: center;
	font-size: 24rpx;
	font-weight: 400;
	color: #0792F3;
}
.charge-btn {
    padding: 2rpx 40rpx;
	font-size: 34rpx;
    color: #fff;
    background: #0792f3;
}
button[disabled].charge-btn {
	opacity: 0.5;
	color: #fff;
	background: #0792f3;
}
/* 蒙层 */
.mask {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    z-index: 100;
}

.mask_model {
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 50%;
    margin: auto;
    background: #fff;
    z-index: 101;
    box-sizing: border-box;
}

.mask_tit {
    height: 60rpx;
    display: flex;
    padding: 10rpx 20rpx;
    align-items: center;
    justify-content: space-between;
    border-bottom: 2rpx solid rgba(0, 0, 0, 0.1);
    font-size: 32rpx;
}

.mask_tit .cancelBtn {
    color: #adafaf;
    padding: 10rpx;
}
.mask_tit .confirmBtn {
    color: #0ec365;
    padding: 10rpx;
}
.mask_content {
    color: #666;
    line-height: 38rpx;
    font-size: 26rpx;
    text-align: center;
    padding: 0 35rpx;
}

.mask_content input {
    width: 580rpx;
    height: 88rpx;
    text-align: center;
    border-radius: 10rpx;
    border: 1rpx solid #d7d7d7;
}
</style>

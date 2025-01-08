<!--
 * @Descripttion: 
 * @Author: huahongbo
 * @Date: 2024-10-14 13:44:23
-->
<template>
  <view class="container">
    <!-- Tab布局 -->
    <template v-if="!showAdd">
      <view class="tab">
        <view class="head-info">
          <view class="head-info-icon">
            <image
              mode="scaleToFill"
              class="avatar-null"
              src="https://fscdn.zto.com/fs41/M07/64/EC/CgRReWdjrDWAGI3SAAALzLxm_0Q013.png"
            ></image>
          </view>
          <view class="list-item__right">
            <view class="list-item__right-top">
              <view class="shop-name van-ellipsis">{{ promoteMobile }}</view>
              <view class="refund-status">({{ promoteName }})</view>
            </view>
            <view class="list-item__right-bottom martop">
              <view class="promotion">我的推广码：</view>
              <view class="promotion-code">{{ otomCode }}</view>
              <view v-if="otomCode" class="copy" @tap.stop="copyCode(otomCode)">
                <image
                  class="copy-info"
                  src="https://fscdn.zto.com/fs21/M02/19/E5/CgRRhGOOkdqAFIbPAAADrI_xIj0842.png"
                ></image>
              </view>
            </view>
          </view>
        </view>
        <view class="search-wrap" :class="{ isFocus: isFocus }">
          <view class="search-input-wrap">
            <view class="search">
              <image
                class="search-img"
                src="https://fscdn.zto.com/fs41/M02/8A/25/CgRReWQQQK6AS0KrAAAFsPKuo5s995.png"
                mode="aspectFit"
              />
            </view>
            <input
              v-model="search"
              class="search-input"
              :focus="isFocus"
              maxlength="11"
              confirm-type="search"
              placeholder="请输入手机号搜索"
              :enableNative="false"
              placeholder-style="color: #B3B3B3;"
              @input="validateSearch"
              @confirm="handleSearch"
              @focus="focus"
            />
            <view v-if="search" class="cancel-wrap" @tap="clearWaybill">
              <image
                class="close-img"
                src="https://fscdn.zto.com/fs41/M0B/89/19/CgRRbWSbgd6ABgZDAAACtC9SMbY631.png"
                mode="aspectFit"
              />
            </view>
          </view>
          <view v-if="isFocus && search.length" class="focus-btn" @tap="handleSearch">
            <text>查询</text>
          </view>
          <view v-if="isFocus && !search.length" class="focus-btn" @tap="cancelSearch">
            <text>取消</text>
          </view>
        </view>
      </view>
      <mescroll-uni
        ref="mescrollRef"
        :page="pageName"
        :up="upOptions"
        :down="downOptions"
        :top="topH"
        :safearea="true"
        :showEmpty="false"
        :bottom="isBottom"
        @init="initData"
        @up="upCallback"
        @down="downCallback"
        @emptyclick="emptyclick"
      >
        <view v-if="Number(myInviteList.length)" class="tab_list">
          <!-- 内容布局 -->
          <view class="items_card">
            <block v-for="(item, index) in myInviteList" :key="index">
              <view class="list-item-wrap van-hairline--bottom" @tap="onItemClick(item)">
                <view class="tou">
                  <image
                    mode="scaleToFill"
                    class="avatar-null"
                    src="https://fscdn.zto.com/fs41/M07/64/EC/CgRReWdjrDWAGI3SAAALzLxm_0Q013.png"
                  ></image>
                </view>
                <view class="list-item__right">
                  <view class="list-item__right-top">
                    <view class="shop-name van-ellipsis">{{ item.receiveMobile || '' }}</view>
                    <view v-if="item.shopName" class="refund-status">({{ item.shopName || '' }})</view>
                  </view>
                  <view class="list-item__right-bottom">
                    <view class="user-mobile">绑定的店铺数：</view>
                    <view class="auth-status">{{ item.receiveShopCount }}</view>
                  </view>
                </view>
              </view>
            </block>
          </view>
        </view>
        <view v-else class="tab_list">
          <zto-list-empty emptyText="暂无记录"></zto-list-empty>
        </view>
      </mescroll-uni>
    </template>
    <template v-if="showAdd && !isLoading">
      <view class="supplement">
        <view class="title">
          开通推广码
        </view>
        <view class="de-title">
          请补充推广员基本信息:
        </view>
        <zto-name-input
          ref="ztoNameInput"
          v-model="address.phone"
          class="cus-tel"
          :required="true"
          :isFocusName="isFocusTel"
          :title="'推广员手机号'"
          :maxlength="11"
          :inputType="'text'"
          :placeholdStr="'请输入手机号'"
          :errName="errMsgObj.errTel"
          @tapInputName="tapInputTel"
          @clearName="clearPhone"
          @input="inputTel"
          @blur="blurTel"
        ></zto-name-input>
        <zto-name-input
          ref="ztoNameInput"
          v-model="address.name"
          class="cus-name"
          :isFocusName="isFocusName"
          :title="'推广员姓名'"
          :maxlength="20"
          :required="true"
          :placeholdStr="'请输入推广员姓名'"
          :errName="errMsgObj.errName"
          @tapInputName="tapInputName"
          @clearName="clearName"
          @input="inputName"
          @blur="blurName"
        ></zto-name-input>
        <zto-name-input
          ref="ztoStudentInput"
          v-model="address.studentCode"
          class="cus-student"
          :class="studentCodeDisable ? 'cus-student-disable' : ''"
          :isFocusName="isFocusStudentCode"
          :title="'我的玺承学员码'"
          :maxlength="100"
          :required="true"
          :placeholdStr="'请输入玺承的学员码'"
          :errName="errMsgObj.errStudentCode"
          :isShowClose="!studentCodeDisable"
          :disabled="studentCodeDisable"
          @tapInputName="tapInputStudentCode"
          @clearName="clearStudentCode"
          @input="inputStudentCode"
          @blur="blurStudentCode"
        ></zto-name-input>
        <view v-if="studentCodeDisable" class="sta-tip">当前手机号已在绑定推广员时绑定了此学员码，不可修改</view>
      </view>
      <bottom-submit
        ref="bottomSubmit"
        class="confirmbtn"
        :submitTxt="'确认'"
        :submitDisable="false"
        :bgColor="'#fff'"
        @submit="submit"
        @concel="concel"
      ></bottom-submit>
    </template>
  </view>
</template>

<script>
import bottomSubmit from './components/supplementBottomSubmit/supplementBottomSubmit'
import { filterSpace, filterSpaceAll, filterEmoji } from '@/utils/regExps'
import { copyInfo, debounce, isMobile, showTip } from '@/utils/util'

import MescrollUni from '@/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni.vue'
import ztoListEmpty from '@/components/zto-list-empty/zto-list-empty'
import { otomGetBaseApi, otomPageAccountApi, otomCreateApi } from '@/api/shopVersion'

const app = getApp()
export default {
  components: { MescrollUni, ztoListEmpty, bottomSubmit },
  data() {
    return {
      pageName: 'afterSalesList',
      showAdd: true,
      //  上拉加载配置
      mescroll: null,
      topH: 170,
      upOptions: {
        auto: false,
        textLoading: '加载中 ...', // 上拉加载中的文本
        textNoMore: '- 没有更多了 -', // 没有更多数据的提示文本
        page: { num: 0, size: 30 }, // 默认值
        bgColor: '#fff',
        noMoreSize: 10, // 如果列表已无数据,可设置列表的总数量要大于5条才显示无更多数据;
        // 列表第一页无任何数据时,显示的空布局

        toTop: {
          // 回到顶部按钮,需配置src才显示
          bottom: 200, // 到底部的距离
          safearea: false
        },
        empty: {
          use: false // 是否启用
        }
      },
      downOptions: {
        bgColor: '#fff',
        auto: false
      },
      isBottom: 0,
      myInviteList: [],
      pageNum: 1,
      pageSize: 30,
      options: null,
      isLoading: true,

      address: {
        name: '',
        phone: '',
        studentCode: ''
      },
      isFocusName: false, // 是否聚焦 姓名
      isFocusTel: false, // 是否聚焦 电话
      errMsgObj: {
        errName: '',
        errTel: '',
        errStudentCode: ''
      },
      isFistLoading: true,
      isFocus: false,
      search: '',

      promoteMobile: '',
      otomCode: '',
      promoteName: '',
      promoteUserId: '',

      isFocusStudentCode: '',
      studentCodeDisable: false
    }
  },
  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    options.from = options && options.from ? options.from : ''
    this.options = options
    const mobile = app.globalData.store.getters.mobile || ''
    this.$set(this.address, 'phone', mobile)
    uni.hideShareMenu()
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},
  /**
   * 生命周期函数--监听页面显示
   */
  async onShow() {
    const isLogin = await this.$handleUserLogin()
    if (isLogin) {
      uni.showLoading({
        title: '加载中...',
        mask: true
      })
      await this.otomGetBase(false)
      if (!this.showAdd && this.isFistLoading) {
        setTimeout(() => {
          this.mescroll && this.mescroll.scrollTo(0)
          this.mescroll && this.mescroll.triggerDownScroll()
          this.isFistLoading = false
        }, 200)
      }
    }
  },
  onShareAppMessage() {},
  methods: {
    tapInputName() {
      this.validateTel()
      setTimeout(() => {
        this.isFocusName = true
      }, 300)
    },
    inputName(e) {
      let val = e.trim()
      if (val && val.length > 20) {
        val = val.slice(0, 20)
      }
      this.address = {
        ...this.address,
        name: val
      }
    },
    blurName() {
      const name = this.address.name
      if (name) {
        this.address = {
          ...this.address,
          name: filterSpace(filterEmoji(name))
        }
      }
      this.validateName()
      setTimeout(() => {
        this.isFocusName = false
      }, 200)
    },
    // 校验表单-姓名
    validateName() {
      const { name } = this.address
      let errName
      if (!name) {
        errName = '请填写推广人姓名'
      } else if (name && name.length > 20) {
        errName = '姓名不能超过20个字'
      } else {
        errName = ''
      }
      this.$set(this.errMsgObj, 'errName', errName)
    }, // 清空姓名
    clearName() {
      this.$set(this.address, 'name', '')
      this.validateName()
    }, // 切换 电话 view / input
    tapInputTel() {
      this.validateName()
      setTimeout(() => {
        this.isFocusTel = true
      }, 300)
    },
    inputTel: debounce(function(e) {
      const tel = e
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9]/g, '')
      this.$set(this.address, 'phone', phoneStr)
      this.validateTel()
    }, 100),

    blurTel() {
      const tel = this.address.phone
      const phoneStr = filterSpaceAll(tel).replace(/[^0-9]/g, '')
      this.$set(this.address, 'phone', phoneStr)
      this.validateTel()
      setTimeout(() => {
        this.isFocusTel = false
      }, 200)
    },
    tapInputStudentCode() {
      this.validateName()
      this.validateTel()
      setTimeout(() => {
        this.isFocusStudentCode = true
      }, 300)
    },
    clearStudentCode() {
      this.$set(this.address, 'studentCode', '')
      this.validateStudentCode()
    },
    inputStudentCode(e) {
      let val = e.trim()
      if (val && val.length > 100) {
        val = val.slice(0, 100)
      }
      this.address = {
        ...this.address,
        studentCode: val
      }
    },
    blurStudentCode() {
      const studentCode = this.address.studentCode
      if (studentCode) {
        this.address = {
          ...this.address,
          studentCode: filterSpace(filterEmoji(studentCode))
        }
      }
      this.validateStudentCode()
      setTimeout(() => {
        this.isFocusStudentCode = false
      }, 200)
    },
    validateStudentCode() {
      const { studentCode } = this.address
      let errStudentCode
      if (!studentCode) {
        errStudentCode = '请填写我的玺承学员码'
      } else if (studentCode && studentCode.length > 100) {
        errStudentCode = '学员码不能超过100个字'
      } else {
        errStudentCode = ''
      }
      this.$set(this.errMsgObj, 'errStudentCode', errStudentCode)
    },
    clearPhone() {
      this.$set(this.address, 'phone', '')
      this.validateTel()
    },
    // 校验表单-电话
    validateTel() {
      const { phone } = this.address
      let errTel
      if (!phone) {
        errTel = '请填写推广人手机号'
        this.$set(this.errMsgObj, 'errTel', errTel)
      } else if (!isMobile(phone)) {
        errTel = '手机号格式有误'
        this.$set(this.errMsgObj, 'errTel', errTel)
      } else {
        this.$set(this.errMsgObj, 'errTel', null)
      }
    },
    // 复制单号
    copyCode(waybill) {
      if (!waybill) return
      copyInfo(waybill).then(res => {
        uni.setStorageSync('clipboardSuccess', true)
      })
    },
    otomGetBase(showMsg = true) {
      return new Promise(resolve => {
        otomGetBaseApi({
          isPromoteAccount: true,
          otomCode: ''
        })
          .then(res => {
            if (res.status && res.result && res.result.promoteMobile) {
              this.promoteMobile = res.result.promoteMobile || ''
              this.otomCode = res.result.otomCode || ''
              this.promoteName = res.result.promoteName || ''
              this.promoteUserId = res.result.promoteUserId || ''
              this.showAdd = false
              this.isLoading = false
              uni.hideLoading()
              resolve(res.result)
              return
            }
            if (res.status && res.result && res.result.studentCode) {
              this.$set(this.address, 'studentCode', res.result.studentCode)
              this.studentCodeDisable = true
              this.showAdd = true
              this.isLoading = false
              uni.hideLoading()
              resolve(false)
              return
            }
            this.studentCodeDisable = false
            this.showAdd = true
            this.isLoading = false
            if (showMsg) {
              showTip(res.message || '网络异常，请稍后重试', '', 2000)
            }
            uni.hideLoading()
            resolve(false)
          })
          .catch(err => {
            this.studentCodeDisable = false
            this.showAdd = true
            this.isLoading = false
            uni.hideLoading()
            if (showMsg) {
              showTip(err.message || '网络异常，请稍后重试', '', 2000)
            }
            resolve(false)
          })
      })
    },
    otomCreate() {
      const { name, phone, studentCode } = this.address
      return new Promise(resolve => {
        otomCreateApi({
          name,
          mobile: phone,
          studentCode
        })
          .then(res => {
            if (res.status) {
              showTip('创建成功', '', 2000)
              resolve(res)
              return
            }
            showTip(res.message || '网络异常，请稍后重试', '', 2000)
            resolve(false)
          })
          .catch(err => {
            showTip(err.message || '网络异常，请稍后重试', '', 2000)
            resolve(false)
          })
      })
    },
    isChineseEnglishNumber(str) {
      return /^[A-Za-z0-9\u4e00-\u9fa5]+$/.test(str)
    },
    submit: debounce(function() {
      this.validateForm()
    }, 500),
    async validateForm() {
      const { errName, errTel, errStudentCode } = this.errMsgObj
      const { name, phone, studentCode } = this.address
      if (errName) {
        showTip(errName, '', 2000)
        return
      }
      if (errTel) {
        showTip(errTel, '', 2000)
        return
      }
      if (errStudentCode) {
        showTip(errStudentCode, '', 2000)
        return
      }
      if (!name) {
        showTip('请填写推广人姓名', '', 2000)
        return
      }
      if (name && name.length > 20) {
        showTip('姓名不能超过20个字', '', 2000)
        return
      }
      if (!phone) {
        showTip('请填写推广人手机号', '', 2000)
        return
      }
      if (!isMobile(phone)) {
        showTip('手机号格式有误', '', 2000)
        return
      }
      if (!this.isChineseEnglishNumber(name)) {
        showTip('姓名只能包含中文、英文和数字', '', 2000)
        return
      }
      if (!studentCode) {
        showTip('请填写我的玺承学员码', '', 2000)
        return
      }
      const res = await this.otomCreate()
      if (res) {
        await this.otomGetBase()
        if (!this.showAdd) {
          setTimeout(() => {
            this.handleSearch()
          }, 200)
        }
      }
    },
    concel() {
      uni.navigateBack({
        delta: 1
      })
    },

    // 初始方法
    initData(mescroll) {
      this.mescroll = mescroll
    },
    // 上拉加载回调
    upCallback(page) {
      this.pageNum = page.num
      this.pageSize = page.size
      this.getList()
    },
    // 下拉刷新回调
    downCallback() {
      this.mescroll.resetUpScroll()
    },

    validateSearch(e) {
      this.$nextTick(() => {
        // 表情空格过滤
        this.search = filterEmoji(filterSpace(e.target.value))
      })
    },
    focus() {
      this.isFocus = true
    },
    // 清空搜索运单条件
    clearWaybill() {
      this.$nextTick(() => {
        this.search = ''
        this.handleSearch()
      })
    },
    // 取消搜索
    cancelSearch() {
      this.isFocus = false
      this.search = ''
      if (this.search) {
        this.handleSearch()
      }
    },
    /**
     *  邀请接口
     */
    handleSearch() {
      this.mescroll.scrollTo(0)
      this.mescroll.triggerDownScroll()
    },
    getList() {
      if (!this.otomCode) return
      const params = { current: this.pageNum, pageSize: this.pageSize }

      if (this.search) {
        params.mobile = this.search
      }
      otomPageAccountApi(params)
        .then(res => {
          if (res.status) {
            let content = this.myInviteList
            if (this.pageNum === 1) {
              content = []
            }
            let list = res.list ? res.list : []
            list = list.map(el => {
              return {
                ...el,
                shopName: el.shopName || '',
                receiveMobile: el.receiveMobile || '',
                receiveShopCount:
                  el.receiveShopCount || el.receiveShopCount === 0 || el.receiveShopCount === '0'
                    ? el.receiveShopCount
                    : '-'
              }
            })
            setTimeout(() => {
              this.myInviteList = content.concat(list)
              this.mescroll.endByPage(list.length, res.pageSize)
              this.isLoading = false
              uni.hideLoading()
            }, 300)
            return
          }
          showTip(res.message || '网络异常，请稍后重试', '', 2000)
          uni.hideLoading()
          this.isLoading = false
          this.mescroll.endByPage(0, 0)
        })
        .catch(err => {
          uni.hideLoading()
          this.isLoading = false
          this.mescroll.endByPage(0, 0)
        })
    },
    // 无数据时 展现 邀请下单按钮 点击 跳转邀请下单
    emptyclick() {},

    onItemClick(item) {
      uni.navigateTo({
        url: `/pagesActivity/oneToOneDetail/detail?receiveShopCount=${
          item.receiveShopCount
        }&receiveMobile=${item.receiveMobile || ''}&shopName=${item.shopName ||
          ''}&receiveUserId=${item.receiveUserId || ''}`
      })
    }
  }
}
</script>
<style lang="scss" scoped>
@import './style.scss';
</style>

import { isNumber, isMobile } from '@/utils/util.js';
import { setBuriedPoint, getTraceInfo } from '@/utils/service.js';
export const queryOrderNumMixin = {
  data() {
    return {
      historyList: [],
      allHistoryList: {},
      // 单号查询历史
      // 输入框中的当前值
      inputValue: '',
      focusInput: false,
      toView: '',
      scrollTop: 0,
      showHistory: false,
      phoneVisible: false,
      phone: '',
      openId: ''
    }
  },
  computed: {
  },
  onLoad() {
  },
  methods: {
    phoneSearch() {
      if (!isMobile(this.phone)) {
        uni.showToast({
          title: '请输入正确的手机号',
          icon: 'none',
          duration: 1500
        });
        return;
      }
      this.imediateOrder()
    },
    onClosePhone() {
      this.phone = '';
      this.phoneVisible = false;
    },
    touchmove(e) {
      console.log(e);
    },
    deleteHistory(index) {
      const that = this
      uni.showModal({
        title: '',
        cancelColor: '#999999',
        confirmColor: '#0659EE',
        content: '你确定要删除本条搜索历史吗？',
        success: function (res) {
          if (res.confirm) {
            that.historyList.splice(index, 1);
            that.allHistoryList[that.openId] = that.historyList
            uni.setStorageSync('historyList', that.allHistoryList);
          } else if (res.cancel) {
            console.log('用户点击取消');
          }
        }
      })

    },
    /**
     * 点击输入的input值
     * @param e
     */
    // searchInput() {
    //   this.showHistory = true;
    //   this.focusInput = true
    // },

    /**
     *  清空输入的单号
     */
    clearInput() {
      this.setData({
        inputValue: ''
      });
    },

    /**
     * 搜索
     */
    async imediateOrder() {
      // 将当前搜索记录存入缓存
      const self = this; // 校验运单号是否符合规则
      const reg = /^[A-Za-z0-9]+$/
      this.inputValue = this.inputValue.replace(/\s*/g, "")
      if (!this.inputValue) {
        uni.showToast({
          title: '请输入运单号',
          icon: 'none',
          mask: true
        });
        return false
      }
      if (!reg.test(this.inputValue)) {
        uni.showToast({
          title: '请输入正确的运单号',
          icon: 'none',
          mask: true
        });
        return false
      }
      // 跳转到‘订单轨迹’页面
      const historyList = [...this.historyList];
      // 如果列表中已经存在，删除旧值，重新插入容器顶部
      const historyIndex = historyList.findIndex((item) => item.text === this.inputValue)
      try {
        uni.showLoading();
        const res = await getTraceInfo({
          billCode: this.inputValue,
          phone: this.phone
        });
        uni.hideLoading();
        if (res.status) {
          this.phoneVisible = false;
          if (res.result) {
            if (historyIndex === -1) {
              historyList.unshift({
                text: this.inputValue,
                phone: this.phone
              });
            } else {
              if (historyList[historyIndex].phone === this.phone) {
                historyList.splice(historyIndex, 1);
              }
              historyList.unshift({
                text: this.inputValue,
                phone: this.phone
              });
            }
            // if (historyList.indexOf(this.inputValue) !== -1) {
            // 	historyList.splice(historyList.indexOf(this.inputValue), 1);
            // }

            // historyList.unshift(this.inputValue); // 最多保存4条检索记录

            if (historyList.length > 10) {
              historyList.splice(historyList.length - 1, 1);
            } // 保存到磁盘
            this.historyList = historyList;
            this.allHistoryList[this.openId] = historyList
            uni.setStorage({
              key: 'historyList',
              data: this.allHistoryList
            });
            console.log(uni.getStorageSync('historyList'))
            uni.navigateTo({
              url: `/pagesPackage/orderWay/index?billCode=${res.result.billCode}&expressNo=${res.result.expressNo}&phone=${this.phone}`
            });
          } else {
            this.phone = ''
            this.showHistory = false
          }

        } else {
          if (res.statusCode === '110' || res.statusCode === 110) {
            this.phone = ''
            this.phoneVisible = true;
          } else {
            uni.showToast({
              title: res.message,
              icon: 'none',
              mask: true
            });
          }
        }
      } catch (err) {
        console.warn('查询运单', err);
      }

      // 埋点

      // let params = {
      //     eventId: '45006'
      // };
      // setBuriedPoint(params);
    },

    /**
     * 简单校验运单号是否符合规则
     * 长度为 5～14 位的字符串
     * @param {String} param0
     */
    validBillCode({ code = '' }) {
      return code && code.length > 4 && code.length <= 14;
    },

    /**
     * 清楚历史记录
     */
    clearHistory() {
      let that = this;
      try {
        uni.showModal({
          title: '',
          cancelColor: '#999999',
          confirmColor: '#0659EE',
          content: '你确定要清空搜索历史吗？',
          success: function (res) {
            if (res.confirm) {
              console.log('用户点击确定');
              that.setData({
                historyList: []
              });
              that.allHistoryList[that.openId] = []
              uni.setStorage({
                key: 'historyList',
                data: that.allHistoryList
              });
              // uni.removeStorageSync('historyList');
            } else if (res.cancel) {
              console.log('用户点击取消');
            }
          }
        });
      } catch (e) { }
    },

    /**
     * 选择当前记录
     * @param e
     */
    selectCurrent(item) {
      this.inputValue = item.text
      this.phone = item.phone
      this.imediateOrder()
    },

    /**
     * 通过扫一扫获取运单号
     */
    getOrderNumByCode() {
      const self = this;
      uni.scanCode({
        success(res) {
          console.log(res);

          if (isNumber(res.result)) {
            self.setData({
              inputValue: res.result
            });
          } else {
            uni.showToast({
              title: '未识别到运单号',
              icon: 'none'
            });
          }
        }
      });
    },

    upper() {
      console.log('占位：函数 upper 未声明');
    },

    lower() {
      console.log('占位：函数 lower 未声明');
    },

    scroll() {
      console.log('占位：函数 scroll 未声明');
    }
  }
}

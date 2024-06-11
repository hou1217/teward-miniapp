import {
  queryUserPrintPrivacySettingApi,
  setOrUpdateUserPrintPrivacySettingApi
} from '@/utils/afterSaleApi'

export const safeStateMixin = {
  data() {
    return {
      safeteObj: {
        senderNameEnFlag: false, // 寄件人用户名加密标识
        senderPhoneEnFlag: false, // 寄件人手机号加密标识
        receiverNameEnFlag: false, // 收件人用户名加密标识
        receiverPhoneEnFlag: false // 收件人手机号加密标识
      }
    }
  },
  computed: {},
  onLoad() {},
  methods: {
    // 获取用户隐私规则配置
    async queryUserPrintPrivacySetting() {
      const { status, result } = await queryUserPrintPrivacySettingApi({})
      if (status && result) {
        this.safeteObj = result
        this.privateList = [
          {
            label: '寄件人电话加密',
            value: 1,
            checked: result.senderPhoneEnFlag
          },
          {
            label: '收件人电话加密',
            value: 2,
            checked: result.receiverPhoneEnFlag
          },
          {
            label: '寄件人姓名加密',
            value: 3,
            checked: result.senderNameEnFlag
          },
          {
            label: '收件人姓名加密',
            value: 4,
            checked: result.receiverNameEnFlag
          }
        ]
      }
    },
    // 保存隐私协议规则
    async setOrUpdateUserPrintPrivacySetting() {
      const [senderPhone, receiverPhone, senderName, receiverName] = this.privateList
      try {
        const { status } = await setOrUpdateUserPrintPrivacySettingApi({
          senderPhoneEnFlag: senderPhone.checked,
          receiverPhoneEnFlag: receiverPhone.checked,
          senderNameEnFlag: senderName.checked,
          receiverNameEnFlag: receiverName.checked
        })
        if (status) {
          console.log('保存成功')
        }
      } catch (error) {}
    }
  }
}

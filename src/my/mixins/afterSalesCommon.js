export const afterSalesCommon = {
  data() {
    return {
      typeCodes: ['return_to_sender', 'return_to_net_code', 'edit_delivery_address', 'modify_recipient_contact_number']
    }
  },
  computed: {},
  onLoad() {},
  methods: {
    cancelText(row) {
      switch (row.orderTypeCode) {
        case 'return_to_sender':
          return '取消退回'
        case 'return_to_net_code':
          return '取消退回'
        case 'edit_delivery_address':
          return '取消改地址'
        case 'modify_recipient_contact_number':
          return '取消改电话'
        default:
          return ''
      }
    }
  }
}

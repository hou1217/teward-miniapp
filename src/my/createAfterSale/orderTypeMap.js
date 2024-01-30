export const returnType = {
  enumKey: 'return',
  enumValue: '退回'
}
export const reminder = {
  enumKey: 'reminder',
  enumValue: '催件'
}
export const editer = {
  enumKey: 'edit',
  enumValue: '改地址/电话'
}
export const check_goods_weight = {
  enumKey: 'check_goods_weight',
  enumValue: '查重量'
}
export const verify_receipt_non_received = {
  enumKey: 'verify_receipt_non_received',
  enumValue: '签收未收到'
}
export const customer_receives_back_order = {
  enumKey: 'customer_receives_back_order',
  enumValue: '签收证明'
}
export const dispatch_drop_in = {
  enumKey: 'dispatch_drop_in',
  enumValue: '派件上门'
}
export const claim = {
  enumKey: 'claim',
  enumValue: '理赔-破损短少丢失'
}
export const get_pick_up_code = {
  enumKey: 'get-pick-up-code',
  enumValue: '获取取件码'
}
export const customer_other_send_site = {
  enumKey: 'customer_other_send_site',
  enumValue: '其他'
}
export const orderTypeMap = {
  returnType,
  reminder,
  editer,
  check_goods_weight,
  verify_receipt_non_received,
  customer_receives_back_order,
  dispatch_drop_in,
  claim,
  get_pick_up_code,
  customer_other_send_site
}

// 回退售后类型下的回退类型
export const returnChildren = {
  return_to_net_code: {
    enumKey: 'return_to_net_code',
    enumValue: '退回寄件网点'
  },
  return_to_sender: {
    enumKey: 'return_to_sender',
    enumValue: '退回寄件人'
  }
}

// 改地址/电话售后类型下的回退类型
export const editChildren = {
  edit_delivery_address: {
    enumKey: 'edit_delivery_address',
    enumValue: '改地址'
  },
  return_to_sender: {
    enumKey: 'modify_recipient_contact_number',
    enumValue: '改电话'
  }
}

// 理赔-破损短少丢失售后类型下的理赔类型
export const claimChildren = {
  claim_damaged: {
    enumKey: 'claim_damaged',
    enumValue: '破损'
  },
  claim_shortage: {
    enumKey: 'claim_shortage',
    enumValue: '短少'
  },
  claim_loss: {
    enumKey: 'claim_loss',
    enumValue: '丢失'
  }
}
// 放假不能理赔时间
export const holidayTimes = [
  {
    start: '2024-02-07 00:00:00',
    end: '2024-02-16 23:59:59',
    message: '春节期间（2.7-2.16）,不能享有极速理赔'
  },
  {
    start: '2024-05-01 00:00:00',
    end: '2024-05-07 23:59:59',
    message: '五一期间（5.1-5.7）,不能享有极速理赔'
  },
  {
    start: '2024-10-01 00:00:00',
    end: '2024-10-07 23:59:59',
    message: '国庆期间（10.1-10.7）,不能享有极速理赔'
  },
  {
    start: '2024-11-01 00:00:00',
    end: '2024-11-11 23:59:59',
    message: '大促期间（11.1-11.7）,不能享有极速理赔'
  }
]

export const menuList = [
  {
    title: '常用服务',
    subMenu: [
      {
        image: 'https://fscdn.zto.com/fs21/M00/91/D4/CgRRhGOIRP-AHr6tAAAaSLfdhLU622.png',
        url: '/pagesPackage/center/page/eFaceAccount/eFaceAccount',
        name: '电子面单',
        eventId: 'tools_face_sheet'
      },
      {
        image: 'https://fscdn.zto.com/fs8/M02/2E/FA/CgRRcWOYKQ-AQoC1AAAU526GVpQ273.png',
        url: '/pagesActivity/sendAddressBook/sendAddressBook',
        name: '寄件人地址',
        eventId: 'send_address'
      },
      {
        image: 'https://fscdn.zto.com/fs21/M02/83/85/CgRRhWOYKRCAScmyAAAVeptTqb8897.png',
        url: '/pagesActivity/receiveAddressBook/receiveAddressBook',
        name: '收件人地址',
        eventId: 'receive_address'
      },

      {
        image: 'https://fscdn.zto.com/fs21/M01/91/D4/CgRRhGOIRP-AARH_AAASBoYQPB0678.png',
        url: '/pagesPackage/sheetTemplate/sheetTemplate',
        name: '打印模板',
        eventId: 'home_template'
      },
      {
        image: 'https://fscdn.zto.com/fs8/M03/41/BE/CgRfYWOIRP-AB0SKAAASUc1G1pc312.png',
        url: '/pagesPackage/center/page/printerManagement/printerManagement',
        name: '打印机管理',
        eventId: 'tools_printer'
      }
    ]
  },
  {
    title: '更多服务',
    subMenu: [
      {
        image: 'https://fscdn.zto.com/fs8/M04/41/BE/CgRfYWOIRP6AILsEAAAOqrwTmbA545.png',
        url: '/pages/buySheet/buySheet?from=center',
        name: '面单充值',
        eventId: 'center_chongzhi'
      },
      {
        image: 'https://fscdn.zto.com/fs21/M02/CD/1A/CgRRhWOIRP6AR_zDAAATucJ1h7M946.png',
        url: '/pagesPackage/center/page/shopMange/shopMange',
        name: '绑定电商',
        eventId: 'shop_mange'
      },
      {
        image: 'https://fscdn.zto.com/fs8/M03/41/BE/CgRfYWOIRP6Ac8VcAAARH_1rffg483.png',
        url: '/pagesPackage/wechatSalesmen/pages/myGoods/myGoods',
        name: '优惠寄账单',
        eventId: 'discount_order'
      },
      {
        image: 'https://fscdn.zto.com/fs8/M03/41/BE/CgRfYWOIRP6Ac8VcAAARH_1rffg483.png',
        url: '/pagesPackage/wechatSalesmen/pages/myGoods/myGoods',
        name: '我的商品',
        eventId: 'tools_my_goods'
      },
      {
        image: 'https://fscdn.zto.com/fs21/M00/91/D4/CgRRhGOIRP6ADgdLAAARLwY9yoo401.png',
        url: '/pagesPackage/agentModel/agent/agent',
        name: '我的代理',
        eventId: 'tool_my_agent'
      },
      {
        image: 'https://fscdn.zto.com/fs21/M03/91/D4/CgRRhGOIRP6AHWjEAAARfO-XlWs944.png',
        url: '/my/reminder-settings/reminder-settings',
        name: '提醒设置',
        eventId: 'reminder_settings'
      },
      {
        image: 'https://fscdn.zto.com/fs21/M01/91/D4/CgRRhGOIRP6AcqBxAAAPPjHCs7s863.png',
        url: '/my/feedback/feedback',
        name: '咨询反馈',
        eventId: 'services_feedback'
      }
    ]
  }
]

export const menu = {
  tools_face_sheet: {
    key: 'tools_face_sheet',
    image: 'https://fscdn.zto.com/fs21/M00/91/D4/CgRRhGOIRP-AHr6tAAAaSLfdhLU622.png',
    url: '/pagesPackage/center/page/eFaceAccount/eFaceAccount',
    name: '电子面单',
    eventId: 'tools_face_sheet'
  },
  send_address: {
    key: 'send_address',
    image: 'https://fscdn.zto.com/fs8/M02/2E/FA/CgRRcWOYKQ-AQoC1AAAU526GVpQ273.png',
    url: '/pagesActivity/sendAddressBook/sendAddressBook',
    name: '寄件人地址',
    eventId: 'send_address'
  },
  receive_address: {
    key: 'receive_address',
    image: 'https://fscdn.zto.com/fs21/M02/83/85/CgRRhWOYKRCAScmyAAAVeptTqb8897.png',
    url: '/pagesActivity/receiveAddressBook/receiveAddressBook',
    name: '收件人地址',
    eventId: 'receive_address'
  },
  home_template: {
    key: 'home_template',
    image: 'https://fscdn.zto.com/fs21/M01/91/D4/CgRRhGOIRP-AARH_AAASBoYQPB0678.png',
    url: '/pagesPackage/sheetTemplate/sheetTemplate',
    name: '打印模板',
    eventId: 'home_template'
  },
  tools_printer: {
    key: 'tools_printer',
    image: 'https://fscdn.zto.com/fs8/M03/41/BE/CgRfYWOIRP-AB0SKAAASUc1G1pc312.png',
    url: '/pagesPackage/center/page/printerManagement/printerManagement',
    name: '打印机管理',
    eventId: 'tools_printer'
  },
  center_chongzhi: {
    key: 'center_chongzhi',
    image: 'https://fscdn.zto.com/fs8/M04/41/BE/CgRfYWOIRP6AILsEAAAOqrwTmbA545.png',
    url: '/pages/buySheet/buySheet?from=center',
    name: '面单充值',
    eventId: 'center_chongzhi'
  },
  shop_mange: {
    key: 'shop_mange',
    image: 'https://fscdn.zto.com/fs21/M02/CD/1A/CgRRhWOIRP6AR_zDAAATucJ1h7M946.png',
    url: '/pagesPackage/center/page/shopMange/shopMange',
    name: '绑定电商',
    eventId: 'shop_mange'
  },
  tools_my_goods: {
    key: 'tools_my_goods',
    image: 'https://fscdn.zto.com/fs8/M03/41/BE/CgRfYWOIRP6Ac8VcAAARH_1rffg483.png',
    url: '/pagesPackage/wechatSalesmen/pages/myGoods/myGoods',
    name: '我的商品',
    eventId: 'tools_my_goods'
  },
  tool_my_agent: {
    key: 'tool_my_agent',
    image: 'https://fscdn.zto.com/fs21/M00/91/D4/CgRRhGOIRP6ADgdLAAARLwY9yoo401.png',
    url: '/pagesPackage/agentModel/agent/agent',
    name: '我的代理',
    eventId: 'tool_my_agent'
  },
  reminder_settings: {
    key: 'reminder_settings',
    image: 'https://fscdn.zto.com/fs21/M03/91/D4/CgRRhGOIRP6AHWjEAAARfO-XlWs944.png',
    url: '/my/reminder-settings/reminder-settings',
    name: '提醒设置',
    eventId: 'reminder_settings'
  },
  services_feedback: {
    key: 'services_feedback',
    image: 'https://fscdn.zto.com/fs21/M01/91/D4/CgRRhGOIRP6AcqBxAAAPPjHCs7s863.png',
    url: '/my/feedback/feedback',
    name: '咨询反馈',
    eventId: 'services_feedback'
  },
  online_services: {
    key: 'online_services',
    image: 'https://fscdn.zto.com/fs41/M0B/8E/A2/CgRReWXyhluAMmGQAAAGJOTKSX8577.png',
    url: '/pages/index/page/h5view/h5view',
    name: '在线客服',
    eventId: 'online_services'
  },
  oneToOne: {
    key: 'oneToOne',
    image: 'https://fscdn.zto.com/fs41/M05/6D/0B/CgRReWdqY5SAMp7zAAAJLt43zLQ122.png',
    url: '/pagesActivity/oneToOne/oneToOne',
    name: '1+1伙伴合作',
    eventId: 'one_to_one'
  },
  discount_order: {
    key: 'discount_order',
    image: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/fd40b551d05a4ab1b86ad166be20043d.png',
    url: '/pagesActivity/discountList/index',
    name: '优惠寄账单',
    showNewIcon: true,
    eventId: 'discount_order'
  },
  discount_invoice: {
    key: 'discount_invoice',
    image: 'https://fscdn.zto.com/cloudm/dfs1407360564386406401/named/494618c30cb248b9a725be6a56dd0497.png',
    url: '/pagesActivity/discountList/index',
    name: '优惠寄开票',
    showNewIcon: false,
    eventId: 'discount_invoice'
  }
  // shopVersion: {
  //   key: 'shopVersion',
  //   image: 'https://fscdn.zto.com/fs41/M0A/8E/A2/CgRReWXyhluAXTNFAAAGg121oPc722.png',
  //   url: '/my/shopVersion/index',
  //   twoUrl: '/my/shopVersion/shopVersionList',
  //   name: '绑定门店',
  //   eventId: 'shopVersion'
  // }
}

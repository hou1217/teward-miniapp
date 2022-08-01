export const menuList = [
    {
        title: '常用工具',
        subMenu: [
            {
                image: '/static/pages/images/icon_center_delegate@3x.png',
                url: '/pagesPackage/agentModel/agent/agent',
                name: '我的代理',
                eventId: 'tool_my_agent'
            },
            {
                image: '/static/pages/images/icon_center_goods@3x.png',
                url: '/pagesPackage/wechatSalesmen/pages/myGoods/myGoods',
                name: '我的商品',
                eventId: 'tools_my_goods'
            },
            {
                image: '/static/pages/images/icon_center_eface@3x.png',
                url: '/pagesPackage/center/page/eFaceAccount/eFaceAccount',
                name: '电子面单',
                eventId: 'tools_face_sheet'
            },
            {
                image: '/static/pages/images/icon_center_printer@3x.png',
                url: '/pagesPackage/center/page/printerManagement/printerManagement',
                name: '打印机管理',
                eventId: 'tools_printer'
            },
            {
                image: '/static/pages/images/icon_center_sender@3x.png',
                url: '/pagesPackage/sendAddressBook/sendAddressBook',
                name: '寄件人地址',
                eventId: 'send_address'
            },
            {
                image: '/static/pages/images/icon_center_receiver@3x.png',
                url: '/pagesPackage/receiveAddressBook/receiveAddressBook',
                name: '收件人地址',
                eventId: 'receive_address'
            }
        ]
    },
    {
        title: '更多服务',
        subMenu: [
            {
                image: '/static/pages/images/icon_center_EB@3x.png',
                url: '/pagesPackage/center/page/shopMange/shopMange',
                name: '绑定电商',
                eventId: 'shop_mange'
            },
            {
                image: '/static/pages/images/icon_center_mailing_code@3x.png',
                url: '/pagesPackage/setSendCode/setSendCode',
                name: '寄件码',
                eventId: 'send_code'
            },
            {
                image: '/static/pages/images/icon_center_search_code@3x.png',
                url: '/pagesPackage/queryCode/queryCode',
                name: '查件码',
                eventId: 'query_ode'
            },
            {
                image: '/static/pages/images/icon_center_feedback@3x.png',
                url: '/pages/feedback/feedback',
                name: '咨询反馈',
                eventId: 'services_feedback'
            },
            {
                image: '/static/pages/images/icon_center_remind@3x.png',
                url: '/pages/reminder-settings/reminder-settings',
                name: '提醒设置',
                eventId: 'reminder_settings'
            },
            {
                image: '/static/pages/images/icon_center_change_account@3x.png',
                url: '/pages/switchAccount/switchAccount',
                name: '切换账号',
                eventId: 'switch_account'
            },
            {
                image: '/static/pages/images/icon_center_logout@3x.png',
                url: 'logout',
                name: '退出登录',
                eventId: 'log_out'
            }
        ]
    }
];

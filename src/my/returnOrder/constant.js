export const PLATFORM_BTN_OPTIONS = [
  {
    platform: 'all',
    footerBtns: ['remark', 'refund', 'clear']
  },
  {
    platform: 'LuBan',
    footerBtns: ['refund', 'remark', 'clear'],
    btn: ['reject']
  },
  {
    platform: 'TaoBao',
    footerBtns: ['remark', 'toOperate', 'clear']
  },
  {
    platform: 'Pdd',
    footerBtns: ['refund', 'remark', 'clear']
  },
  {
    platform: 'KuaiShou',
    footerBtns: ['remark', 'clear', 'toOperate2'],
    btn: ['refund']
  },
  {
    platform: 'XiaoHongShu',
    footerBtns: ['refund', 'remark', 'clear'],
    btn: ['reject']
  },
  {
    platform: 'ShiPinHao',
    footerBtns: ['refund', 'remark', 'clear'],
    btn: ['reject']
  },
  {
    platform: 'ALi1688',
    footerBtns: ['remark', 'toOperate', 'clear']
  }
]

export const PLATFORM_LOGO_OPTIONS = {
  ShiPinHao: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/platform/ShiPinHao2.png',
  LuBan: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/platform/Douyin2.png',
  TaoBao: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/platform/TaoBao2.png',
  Pdd: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/platform/Pdd2.png',
  KuaiShou: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/platform/KuaiShou2.png',
  XiaoHongShu: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/platform/XiaoHongShu.png',
  ALi1688: 'https://fscdn.zto.com/GetPublicFile/clouddrive/PRO_120/platform/ALi1688.png'
}

export const BILL_TYPE_OPTIONS = {
  1: '发货',
  2: '退货',
  3: '换货',
  4: '补寄'
}

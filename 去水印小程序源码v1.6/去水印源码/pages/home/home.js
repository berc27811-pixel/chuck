// pages/home/home.js
var ad = require('../../utils/ad')

Page({
  /**
   * 页面的初始数据
   */
  data: {
    customAdUnitId: '',
    weixin: '',
  },
  goHelp() {
    wx.navigateTo({
      url: '/pages/help/index',
    })
  },

  kefu: function () {
    wx.setClipboardData({
      data: this.data.weixin,
      success: function () {
        wx.showToast({
          title: '已复制',
          icon: 'none'
        })
      }
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 设置自定义广告ID
    this.setData({
      customAdUnitId: ad.adConfig.customAdUnitId,
      weixin: ad.weixin
    })


    // 初始化广告计数器
    ad.initAdCounters()

    // 创建并显示插屏广告
    if (ad.createInterstitialAd()) {
      ad.showInterstitialAd(2000) // 延迟2秒显示
    }
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {},

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {},

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {},

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {},

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {},

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: '这里可以免费短视频去水印下载',
      path: 'pages/index/index',
      imageUrl: '../../images/sharp.jpg'
    }
  },

  onShareTimeline: function () {
    return {
      title: '这里可以免费短视频去水印下载',
      path: 'pages/index/index',
      imageUrl: '../../images/sharp.jpg'
    }
  },

  // 广告相关处理函数
  adLoad: function () {
    ad.handleCustomAd.onLoad()
  },

  adError: function (err) {
    ad.handleCustomAd.onError(err)
  },

  adClose: function () {
    ad.handleCustomAd.onClose()
  },

  // 功能导航处理函数
  goToVideoRemoval: function () {
    wx.switchTab({
      url: '/pages/index/index'
    })
  },

  goToLiveAnalysis: function () {
    wx.switchTab({
      url: '/pages/xhslive/xhslive'
    })
  },

  goToDomains: function () {
    wx.navigateTo({
      url: '/pages/domains/index'
    })
  },

  goToHistory: function () {
    wx.navigateTo({
      url: '/pages/history/index'
    })
  }
})
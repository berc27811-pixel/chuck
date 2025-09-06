// pages/vip/index.js
var ad = require('../../utils/ad')
Page({
  /**
   * 页面的初始数据
   */
  data: {
    weixin: ""
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.setData({
      weixin:ad.weixin
    })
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
  onShareAppMessage() {},

  copyApiLink: function () {
    wx.setClipboardData({
      data: 'https://api.mz9.top',
      success: function () {
        wx.showToast({
          title: '链接已复制',
          icon: 'success'
        })
      }
    })
  },

  openTutorial: function () {
    wx.setClipboardData({
      data: 'https://xajv6qizs45.feishu.cn/docx/ZkxMdwl68oFMFLxr5KZcUhzNnie?from=from_copylink',
      success: function () {
        wx.showToast({
          title: '链接已复制',
          icon: 'success'
        })
      }
    })
  },

  copyWeChat: function () {
    wx.setClipboardData({
      data: 'onecat2099',
      success: function () {
        wx.showToast({
          title: '微信号已复制',
          icon: 'success'
        })
      }
    })
  },


  kefu: function () {
    wx.setClipboardData({
      data:this.data.weixin,
      success: function () {
        wx.showToast({
          title: '已复制',
          icon: 'success'
        })
      }
    })
  }
})
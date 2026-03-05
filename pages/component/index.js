// index.js
Page({
  data:{
    list:[
      {
        id:"view",
        name:"视图容器",
        open:false,
        pages:['view','scroll-view','swiper']
      },
      {
        id:"content",
        name:"基础内容",
        open:false,
        pages:['text','icon','progress']
      },
      {
        id:"form",
        name:"表单组件",
        open:false,
        pages:['button','checkbox','form','input','label','picker','radion','slider','switch']
      },
      {
        id:"feedback",
        name:"操作反馈",
        open:false,
        pages:['action-sheet','modal','toast','loading']
      },

    ]
  },
  widgetsToggle:function(res) {
    var id = res.currentTarget.id;
    var list = this.data.list;
    for(var i = 0,len = list.length; i < len; i++) {
      if(list[i].id == id) {
        list[i].open = !list[i].open;
      } else {
        list[i].open = false;
      }
    }
    this.setData({
      list:list
    });
  }
});
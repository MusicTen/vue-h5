export const follow = [
  {
    type: 'follow',
    circleName: "职场那些事er",
    circleImg: require("@/assets/img/plan/7.png"),
    concernType: "职场人士",
    concernNum: "25万",
    topThreeImgs: [
      require("@/assets/img/plan/1.png"),
      require("@/assets/img/plan/2.png"),
      require("@/assets/img/plan/3.png")
    ],
    title: "这是我见过怼马云最恨的",
    summary:
      "马云谈996归根到底是希望员工倾注在工作上更多的经历，回头看马云的成长史，做老师的时候又花了多少精力在本职工作上呢？",
    imgs: [
      require("@/assets/img/car/plan1.jpg"),
      require("@/assets/img/car/plan2.jpg"),
      require("@/assets/img/car/plan3.jpg"),
      require("@/assets/img/car/plan4.jpg"),
      require("@/assets/img/car/plan5.jpg"),
      require("@/assets/img/car/plan7.jpg")
    ],
    publisher: "首席内幕官",
    publisherImg: require("@/assets/img/car/headImg.jpg"),
    hotcomment: {
      commentator: "我是一个杠精",
      comment: "马爸爸为我们证实了一个道理: 好好干本职工作是没有前途的。"
    },
    commentNum: 755,
    agreeNum: 255,
    shareNum: 126,
    collectNum: 36
  },
  {
    type: 'follow',
    circleName: "单身那些事er",
    circleImg: require("@/assets/img/plan/8.png"),
    concernType: "单身男女",
    concernNum: "21万",
    topThreeImgs: [
      require("@/assets/img/plan/4.png"),
      require("@/assets/img/plan/5.png"),
      require("@/assets/img/plan/6.png")
    ],
    title: "这是我见过怼马云最恨的",
    summary:
      "本来是想帮朋友吓跑相亲对象，没想到对方居然一开始就知道？？这样的相亲对象太沙(可)雕(爱)了！来感受一下hahahahahahaha",
    imgs: [
      require("@/assets/img/car/plan1.jpg"),
      require("@/assets/img/car/plan2.jpg"),
      require("@/assets/img/car/plan3.jpg"),
      require("@/assets/img/car/plan4.jpg"),
      require("@/assets/img/car/plan5.jpg"),
      require("@/assets/img/car/plan7.jpg")
    ],
    publisher: "皮咔皮咔皮卡丘",
    publisherImg: require("@/assets/img/logo.png"),
    hotcomment: {
      commentator: "我是一个杠精",
      comment: "马爸爸为我们证实了一个道理: 好好干本职工作是没有前途的。"
    },
    commentNum: 359,
    agreeNum: 137,
    shareNum: 86,
    collectNum: 49
  }
]

export const popular = follow.map((post, index) => ({
  ...post,
  type: 'popular',
  circleName: index === 0 ? '热门那些事er' : post.circleName,
  imgs: [...post.imgs].reverse()
}))

import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "エレメンタルバッジ",
		'zh-tw': "元素徽章"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている、名前に「シャワーズV」または「サンダースV」または「ブースターV」とつくポケモンがワザを使うためのエネルギーは、無エネルギー1個ぶん少なくなる。",
		'zh-tw': "寶可夢道具卡，附於自己的寶可夢使用。1隻寶可夢只可附上1張寶可夢道具卡，並且保持附加狀態。"
	},

	trainerType: "Tool",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570525 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card
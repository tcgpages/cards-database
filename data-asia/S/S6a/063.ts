import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "スノーリーフバッジ",
		'zh-tw': "雪葉徽章"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている、名前に「リーフィアV」または「グレイシアV」とつくポケモンのにげるためのエネルギーと弱点は、すべてなくなる。",
		'zh-tw': "寶可夢道具卡，附於自己的寶可夢使用。1隻寶可夢只可附上1張寶可夢道具卡，並且保持附加狀態。"
	},

	trainerType: "Tool",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 577287 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card
import { Card } from "../../../interfaces"
import Set from "../S6a"

const card: Card = {
	set: Set,

	name: {
		ja: "月と太陽のバッジ",
		'zh-tw': "月亮與太陽徽章"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている、名前に「エーフィV」または「ブラッキーV」とつくポケモンは、相手が手札からサポートを出して使ったとき、その効果を受けない。",
		'zh-tw': "寶可夢道具卡，附於自己的寶可夢使用。1隻寶可夢只可附上1張寶可夢道具卡，並且保持附加狀態。"
	},

	trainerType: "Tool",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570526 },
			languages: ["ja"],
		},
	],
	rarity: "Uncommon"
}

export default card
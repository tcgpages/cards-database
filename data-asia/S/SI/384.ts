import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "ガラルのむねあて",
		'zh-tw': "伽勒爾的胸甲"
	},

	illustrator: "inose yukie",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている、名前に「ガラル」とつくポケモンが、相手のポケモンから受けるワザのダメージは「-30」される。",
		'zh-tw': "寶可夢道具卡，附於自己的寶可夢使用。1隻寶可夢只可附上1張寶可夢道具卡，並且保持附加狀態。"
	},

	trainerType: "Tool",
	regulationMark: "E",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588094,
				tcgplayer: 595993,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card
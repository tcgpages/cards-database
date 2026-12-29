import { Card } from "../../../interfaces"
import Set from "../SPD"

const card: Card = {
	set: Set,

	name: {
		'zh-tw': "葉隱披風",
		ja: "葉隠れポンチョ"
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		'zh-tw': "寶可夢道具卡，附於自己的寶可夢使用。1隻寶可夢只可附上1張寶可夢道具卡，並且保持附加狀態。",
		ja: "このカードをつけている「ポケモンVSTAR・VMAX」は、相手が手札からサポートを出して使ったとき、その効果を受けない。"
	},

	trainerType: "Tool",
	regulationMark: "F",
	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 667508,
				tcgplayer: 594041,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card
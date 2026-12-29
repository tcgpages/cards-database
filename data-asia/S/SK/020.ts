import { Card } from "../../../interfaces"
import Set from "../SK"

const card: Card = {
	set: Set,

	name: {
		'zh-tw': "大護符",
		ja: "大きなおまもり"
	},

	illustrator: "inose yukie",
	category: "Trainer",

	effect: {
		'zh-tw': "寶可夢道具卡，附於自己的寶可夢使用。1隻寶可夢只可附上1張寶可夢道具卡，並且保持附加狀態。",
		ja: "このカードをつけているポケモンの最大HPは「30」大きくなる。"
	},

	trainerType: "Tool",
	regulationMark: "D",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 606523,
				tcgplayer: 594145,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card
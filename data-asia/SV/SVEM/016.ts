import { Card } from "../../../interfaces"
import Set from "../SVEM"

const card: Card = {
	set: Set,

	name: {
		ja: "勇気のおまもり",
		'zh-tw': "勇氣護符"
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	effect: {
		ja: "このカードをつけているたねポケモンの最大HPは「+50」される。",
		'zh-tw': "附有這張卡的【基礎】寶可夢的最大HP「+50」。"
	},

	trainerType: "Tool",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 734235,
				tcgplayer: 589013,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card
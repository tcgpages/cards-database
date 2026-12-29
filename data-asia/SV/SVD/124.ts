import { Card } from "../../../interfaces"
import Set from "../SVD"

const card: Card = {
	set: Set,

	name: {
		ja: "岩のむねあて",
		'zh-tw': "岩石胸甲"
	},

	illustrator: "Toyste Beach",
	category: "Trainer",

	effect: {
		ja: "このカードをつけている闘ポケモンが、相手のポケモンから受けるワザのダメージは「-30」される。",
		'zh-tw': "附有這張卡的【鬥】寶可夢，受到對手的寶可夢招式的傷害「-30」點。"
	},

	trainerType: "Tool",
	regulationMark: "G",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 721182,
				tcgplayer: 588818,
			},
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card
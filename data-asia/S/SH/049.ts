import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "丹帝"
	},

	illustrator: "Ken Sugimori",
	category: "Trainer",

	effect: {
		'zh-tw': "在這個回合，自己的寶可夢使用的招式，對對手的戰鬥寶可夢造成的傷害「+30」點。"
	},

	trainerType: "Supporter",
	regulationMark: "D"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "ダンデ" },
	illustrator: "Ken Sugimori",
	category: "Trainer",
	trainerType: "Supporter",

	effect: { ja: "この番、自分のポケモンが使うワザの、相手のバトルポケモンへのダメージは「+30」される。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564233,
				tcgplayer: 596179,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export const localized = { ja }
export default card
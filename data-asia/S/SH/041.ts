import { Card } from "../../../interfaces"
import Set, { localized as localSets } from "../SH"

const card: Card = {
	set: Set,
	rarity: "None",

	name: {
		'zh-tw': "粉碎之錘"
	},

	illustrator: "sadaji",
	category: "Trainer",

	effect: {
		'zh-tw': "擲1次硬幣若為正面，則選擇1個對手的場上寶可夢身上附加的能量，將其丟棄。"
	},

	trainerType: "Item",
	regulationMark: "D"
}

const ja: Card = {
	set: localSets.ja,
	name: { ja: "クラッシュハンマー" },
	illustrator: "sadaji",
	category: "Trainer",
	trainerType: "Item",

	effect: { ja: "コインを1回投げオモテなら、相手の場のポケモンについているエネルギーを1個選び、トラッシュする。" },

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564225,
				tcgplayer: 596172,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
}

export const localized = { ja }
export default card
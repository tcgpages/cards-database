import { Card } from "../../../interfaces"
import Set from "../SI"

const card: Card = {
	set: Set,

	name: {
		ja: "クラッシュハンマー",
		'zh-tw': "粉碎之錘"
	},

	illustrator: "sadaji",
	category: "Trainer",

	effect: {
		ja: "コインを1回投げオモテなら、相手の場のポケモンについているエネルギーを1個選び、トラッシュする。",
		'zh-tw': "擲1次硬幣若為正面，則選擇1個對手的場上寶可夢身上附加的能量，將其丟棄。"
	},

	trainerType: "Item",
	regulationMark: "F",
	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 588082,
				tcgplayer: 595973,
			},
			languages: ["ja"],
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { tcgplayer: 595974 },
			languages: ["ja"],
		},
	],
	rarity: "None"
}

export default card
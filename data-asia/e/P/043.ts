import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえんほうしゃ" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "自分についている「炎」エネルギーカードを1枚トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613706,
				cardmarket: 571233,
			},
		},
	],
	rarity: "Promo",
	dexId: [244],
}

export default card

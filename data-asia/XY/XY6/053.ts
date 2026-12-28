import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "オニドリル" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "大きな 翼で １日中 飛び回る 体力の 持ち主。 鋭い クチバシで 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "オニスズメ" },

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ドリルライナー" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563662,
				tcgplayer: 603828,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563662,
				tcgplayer: 603828,
			},
		},
	],
	rarity: "Common",
	dexId: [22],
}

export default card

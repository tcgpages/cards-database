import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "フラエッテ" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "５人そろえば 美少女戦隊!? 華麗なワザを おひろめします！" },
	stage: "Stage1",
	evolveFrom: { ja: "フラベベ" },

	attacks: [
		{
			name: { ja: "はなふぶき" },
			cost: ["Fairy"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "はっぱカッター" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563137,
				tcgplayer: 605464,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [670],
}

export default card

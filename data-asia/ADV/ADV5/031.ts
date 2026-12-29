import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "トドグラー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "タマザラシ" },

	attacks: [
		{
			name: { ja: "いてつくかぜ" },
			cost: ["Water"],
			effect: { ja: "相手のポケモン全員に、弱点・抵抗力に関係なく、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "ロケットずつき" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784029 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784029 },
		},
	],
	rarity: "Rare",
	dexId: [364],
}

export default card

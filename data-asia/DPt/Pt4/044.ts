import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ゴクリン" },
	illustrator: "Sachiko Adachi",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 21,

	attacks: [
		{
			name: { ja: "こらえる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、ワザのダメージで自分の残りHPがなくなった場合、自分はきぜつせず、残りHPが「10」になる。" },
		},
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 676177 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676177 },
		},
	],
	rarity: "Common",
	dexId: [316],
}

export default card

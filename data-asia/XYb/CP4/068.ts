import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "カラカラ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "死に別れた 母親の 骨を いつも 被っているので 素顔が どんなふうか わからない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きまぐれタックル" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562747,
				tcgplayer: 605565,
			},
		},
	],
	rarity: "None",
	dexId: [104],
}

export default card

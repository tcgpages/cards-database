import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "ウインディ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "いふうどうどうとした すがたは ふるくから ひとびとの こころを とりこにしてきた。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガーディ" },
	level: 32,

	attacks: [
		{
			name: { ja: "かけぬける" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
		{
			name: { ja: "かえん" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678447,
				tcgplayer: 608991,
			},
		},
	],
	rarity: "None",
	dexId: [59],
}

export default card

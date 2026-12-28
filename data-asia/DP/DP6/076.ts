import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ムクバード" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "ムックル" },
	level: 18,

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "エアショット" },
			damage: 20,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690635,
				tcgplayer: 608223,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690635,
				tcgplayer: 608223,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [397],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ミツハニー" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "しらせる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からカードを1枚引く。その後、のぞむなら、自分を自分のベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690565,
				tcgplayer: 608125,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690565,
				tcgplayer: 608125,
			},
		},
	],
	rarity: "Common",
	dexId: [415],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Basic",
	level: 15,

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
		{
			name: { ja: "パンチ" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676189,
				tcgplayer: 607669,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676189 },
		},
	],
	rarity: "Common",
	dexId: [453],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "Hiroki Fuchino",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "おどろかす" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札から、オモテを見ないでカードを1枚選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "+10" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698845,
				tcgplayer: 605909,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698845,
				tcgplayer: 605909,
			},
		},
	],
	rarity: "Common",
	dexId: [355],
}

export default card

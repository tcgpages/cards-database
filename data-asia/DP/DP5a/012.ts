import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ドンメル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "しゃくねつの マグマを せなかの コブに ためている。あめに あたると マグマが ひえて うごきが にぶる。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "こがす" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698458,
				tcgplayer: 606915,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698458,
				tcgplayer: 606915,
			},
		},
	],
	rarity: "Common",
	dexId: [322],
}

export default card

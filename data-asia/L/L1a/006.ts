import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ハネッコ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 30,
	types: ["Grass"],

	description: { ja: "ハネッコどうし あつまって かぜに ふきとばされないように している。 でも そよかぜに ふかれるのはすき。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびはねる" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "のぞむなら、このポケモンをベンチポケモンと入れ替えてよい。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669920,
				tcgplayer: 608008,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669920 },
		},
	],
	rarity: "Common",
	dexId: [187],
}

export default card

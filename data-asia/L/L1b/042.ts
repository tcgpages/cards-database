import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ネイティ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "ふだんは ちじょうで エサをさがすが ごくたまに きのえだに とびのって きのめを ついばんだりする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "テレポート" },
			cost: ["Psychic"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670035,
				tcgplayer: 608277,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670035 },
		},
	],
	rarity: "Common",
	dexId: [177],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ノコッチ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "だれかに みられると シッポで じめんを ほって うしろむきに にげだすのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "へびにらみ" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ぱっときえる" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "このポケモンと、ついているすべてのカードを、手札にもどす。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669975,
				tcgplayer: 608063,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669975,
				tcgplayer: 608176,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [206],
}

export default card

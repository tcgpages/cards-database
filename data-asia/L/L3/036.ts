import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "アンノーン" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "からだじたいは うすっぺらく いつも かべに はりついている。 かたちに なにか いみがあるらしい。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "CURE［キュア］" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分のバトルポケモンの特殊状態を、すべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "めざめるパワー" },
			damage: 10,
			cost: ["Psychic"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668821,
				tcgplayer: 608412,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668821 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668821 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668821 },
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card

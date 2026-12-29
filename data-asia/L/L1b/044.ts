import { Card } from "../../../interfaces"
import Set from "../L1b"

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
			name: { ja: "FLASH［フラッシュ］" },
			effect: { ja: "自分の番に、このカードを手札からベンチに出したとき、1回使える。自分の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。" },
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
				cardmarket: 670037,
				tcgplayer: 608279,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670037 },
		},
	],
	rarity: "Uncommon",
	dexId: [201],
}

export default card

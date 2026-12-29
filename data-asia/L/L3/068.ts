import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "エイパム" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "ちからづよい シッポだけで きの えだに ぶらさがって からだを ささえることが できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さるまね" },
			cost: ["Colorless"],
			effect: { ja: "自分の手札が、相手の手札と同じ枚数になるように、自分の山札からカードを引く。" },
		},
		{
			name: { ja: "しっぽでパンチ" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 668853,
				tcgplayer: 608444,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668853 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 668853,
				tcgplayer: 608525,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668853 },
		},
	],
	rarity: "Common",
	dexId: [190],
}

export default card

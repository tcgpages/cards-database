import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ビードル" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "どくばりは とても きょうりょく。 めだつ からだの いろは あいてに けいかいを させるためだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スピードしんか" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。" },
		},
		{
			name: { ja: "チクチクさす" },
			damage: 10,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669915,
				tcgplayer: 608003,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669915 },
		},
	],
	rarity: "Common",
	dexId: [13],
}

export default card

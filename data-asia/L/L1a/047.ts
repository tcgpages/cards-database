import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オニスズメ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "みじかい ハネを はばたかせ くさむらの むしを おいだしては みじかい くちばしで ついばむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねやすめ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「40」回復する。次の自分の番、このポケモンは、にげられない。" },
		},
		{
			name: { ja: "はばたく" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 669961,
				tcgplayer: 608049,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669961,
				tcgplayer: 608141,
			},
		},
	],
	rarity: "Common",
	dexId: [21],
}

export default card

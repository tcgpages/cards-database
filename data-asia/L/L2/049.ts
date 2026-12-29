import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "エアームド" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "いばらの なかに すをつくる。 トゲで きずつきながら そだてられた ヒナの ハネは かたくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スチールコート" },
			cost: ["Metal"],
			effect: { ja: "自分の山札の鋼エネルギーを1枚、自分のポケモン1匹につける。そして山札を切る。" },
		},
		{
			name: { ja: "するどいはね" },
			damage: 40,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669051,
				tcgplayer: 608843,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669051 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669051,
				tcgplayer: 608924,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669051 },
		},
	],
	rarity: "Rare",
	dexId: [227],
}

export default card

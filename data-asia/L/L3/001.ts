import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "マダツボミ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "ひょろっとした からだつき だが えものを とらえるときの うごきは めにも とまらないほど すばやい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さそうかおり" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
		{
			name: { ja: "へなへなタックル" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "このポケモンにも10ダメージ。" },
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
				cardmarket: 668785,
				tcgplayer: 608377,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668785 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668785 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668785 },
		},
	],
	rarity: "Common",
	dexId: [69],
}

export default card

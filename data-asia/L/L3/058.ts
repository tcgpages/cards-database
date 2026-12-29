import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "ポッポ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "くさむらや もりに おおく ぶんぷ。 おとなしい せいかくで はばたいて すなをかけ てきを おいはらう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんれい" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のポケモンを1枚、相手に見せてから、手札に加える。このポケモンと、ついているすべてのカードを、山札にもどす。そして山札を切る。" },
		},
		{
			name: { ja: "かっくう" },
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
				cardmarket: 668843,
				tcgplayer: 608434,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668843 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668843 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668843 },
		},
	],
	rarity: "Common",
	dexId: [16],
}

export default card

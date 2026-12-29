import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "オオタチ" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "ほそながい からだの かたちに あわせた すを つくり ほかの ポケモンは はいれなくしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "オタチ" },

	attacks: [
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札のポケモンを1枚、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "クイックアタック" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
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
				cardmarket: 669971,
				tcgplayer: 608059,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669971 },
		},
	],
	rarity: "Rare",
	dexId: [162],
}

export default card

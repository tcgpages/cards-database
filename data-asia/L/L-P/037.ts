import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "メリープ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "からだに せいでんきが たまると たいもうが いつもの 2ばいほどに ふくらむ。 さわると しびれる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "せいでんき" },
			cost: ["Colorless"],
			effect: { ja: "おたがいの場の「メリープ」の数ぶんまでの雷エネルギーを、自分の山札から選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 608576,
				cardmarket: 566151,
			},
		},
	],
	rarity: "Promo",
	dexId: [179],
}

export default card

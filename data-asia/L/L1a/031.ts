import { Card } from "../../../interfaces"
import Set from "../L1a"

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
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669945,
				tcgplayer: 608033,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669945 },
		},
	],
	rarity: "Common",
	dexId: [179],
}

export default card

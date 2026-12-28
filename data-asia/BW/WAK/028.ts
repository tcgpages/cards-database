import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ナゲキ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "自分より 大きな 相手と 出会うと 無性に 投げたくなる。 強くなると 帯を 取り替える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567930 },
		},
	],
	rarity: "None",
	dexId: [538],
}

export default card

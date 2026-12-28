import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "電気を 溜める 性質。 時々 思い切り 放電 しないと ストレスを 感じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんげき" },
			damage: 40,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598339,
				cardmarket: 469869,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [25],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "つくる 電気が 強力な ピカチュウほど ほっぺの 袋は 軟らかく よく 伸びるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワイルドボルト" },
			damage: 90,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 597496,
				cardmarket: 657080,
			},
		},
	],
	regulationMark: "F",
	rarity: "Promo",
	dexId: [25],
}

export default card

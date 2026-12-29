import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "体内で 燃える エネルギーに よって 活動しているが どんな エネルギーなのかは 不明である。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「40」回復する。" },
		},
		{
			name: { ja: "はたく" },
			damage: 40,
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569096,
				tcgplayer: 601497,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569096 },
		},
	],
	rarity: "Common",
	dexId: [622],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "体内で 燃える エネルギーに よって 活動しているが どんな エネルギーなのかは 不明である。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
		{
			name: { ja: "いわくだき" },
			damage: "30+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564095,
				tcgplayer: 603468,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564095 },
		},
	],
	rarity: "Common",
	dexId: [622],
}

export default card

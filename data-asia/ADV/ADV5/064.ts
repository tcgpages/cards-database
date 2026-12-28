import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "バクオング" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ドゴーム" },

	attacks: [
		{
			name: { ja: "ハウリング" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "じゅうていおん" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。" },
		},
		{
			name: { ja: "ばくおん" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手をこんらんにする。" },
		},
		{
			name: { ja: "ハイパーボイス" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784077 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784077 },
		},
	],
	rarity: "Holo Rare",
	dexId: [295],
}

export default card

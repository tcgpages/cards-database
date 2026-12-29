import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "人や ポケモンの 感情を 敏感に キャッチ。 敵意を 感じると 物陰に 隠れる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つぶやく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "マジカルショット" },
			damage: 20,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563564,
				tcgplayer: 603964,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563564,
				tcgplayer: 603964,
			},
		},
	],
	rarity: "Common",
	dexId: [280],
}

export default card

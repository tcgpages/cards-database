import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "古代の 科学力に よって 粘土から つくられた ポケモン。 数千年 動き続ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "メガトンパンチ" },
			damage: 50,
			cost: ["Psychic", "Psychic", "Colorless"],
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
				cardmarket: 567549,
				tcgplayer: 602732,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567549,
				tcgplayer: 602732,
			},
		},
	],
	rarity: "Common",
	dexId: [622],
}

export default card

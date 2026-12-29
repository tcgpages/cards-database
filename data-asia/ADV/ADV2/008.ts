import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ハブネーク" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げきどく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "スマートポイズン" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手がポケモンexなら、相手をどくとねむりにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784382,
				tcgplayer: 613573,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784382,
				tcgplayer: 613573,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [336],
}

export default card

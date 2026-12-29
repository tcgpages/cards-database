import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ハンテール" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "パールル" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ダークスプラッシュ" },
			damage: "40+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "おたがいの場の悪ポケモンの数×10ダメージを追加する。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784033,
				tcgplayer: 612510,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784033,
				tcgplayer: 612510,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [367],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "エネコロロ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],
	stage: "Stage1",
	evolveFrom: { ja: "エネコ" },

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ダブルエネだまMAX" },
			damage: "10×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいのバトルポケモン全員の基本エネルギーの合計×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784262,
				tcgplayer: 612891,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784262,
				tcgplayer: 612891,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [301],
}

export default card

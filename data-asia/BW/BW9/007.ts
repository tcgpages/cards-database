import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "チョボマキ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "カブルモと 一緒に いるときに 電気的な 刺激を 受けると お互いの 体が 進化する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567519,
				tcgplayer: 602769,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567519,
				tcgplayer: 602769,
			},
		},
	],
	rarity: "Common",
	dexId: [616],
}

export default card

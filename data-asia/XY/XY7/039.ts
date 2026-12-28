import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ヌオー" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 110,
	types: ["Fighting"],

	description: { ja: "のんびりとした 性格で 気ままに 泳いでは いつも 船底に 頭を ぶつけている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウパー" },

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "どしゃくずし" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563551,
				tcgplayer: 603963,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563551 },
		},
	],
	rarity: "Common",
	dexId: [195],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "コノハナ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "コノハナが 奏でる 草笛の 音色は 人を 不安にさせる。 森の 奥に 住んでいる。" },
	stage: "Stage1",
	evolveFrom: { ja: "タネボー" },

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "いあいぎり" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564309,
				tcgplayer: 603381,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564309 },
		},
	],
	rarity: "Common",
	dexId: [274],
}

export default card

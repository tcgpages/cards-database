import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "最高の 科学力で 生み出された 人工の ポケモン。 電子空間を 移動できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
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
				cardmarket: 567571,
				tcgplayer: 602758,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567571,
				tcgplayer: 602758,
			},
		},
	],
	rarity: "Common",
	dexId: [137],
}

export default card

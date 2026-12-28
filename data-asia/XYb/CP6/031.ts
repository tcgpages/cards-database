import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "コイキング" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 30,
	types: ["Water"],

	description: { ja: "力も スピードも ほとんどダメ。 世界で 一番 弱くて なさけない ポケモンだ。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Water"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562487,
				tcgplayer: 606120,
			},
		},
	],
	rarity: "Common",
	dexId: [129],
}

export default card

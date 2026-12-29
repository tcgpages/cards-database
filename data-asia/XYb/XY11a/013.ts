import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "カラナクシ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "住む 場所の 環境に よって 体の 形や 色が 変化しやすい ポケモンだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562631,
				tcgplayer: 603247,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562631 },
		},
	],
	rarity: "Common",
	dexId: [422],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "イシズマイ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "てごろな サイズの 石が あると 口から 液体を 分泌して 中に 入るための 穴をあける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ。" },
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
				cardmarket: 568484,
				tcgplayer: 601615,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568484,
				tcgplayer: 601615,
			},
		},
	],
	rarity: "Common",
	dexId: [557],
}

export default card

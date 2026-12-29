import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ユキノオー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "雪の花が 咲くころ どこからか 姿を 現し 花が散ると また どこかに 姿を 隠す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキカブリ" },

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 40,
			cost: ["Grass", "Grass"],
		},
		{
			name: { ja: "ごっつんヘッド" },
			damage: 80,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンと相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567532,
				tcgplayer: 602702,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567532,
				tcgplayer: 602702,
			},
		},
	],
	rarity: "Common",
	dexId: [460],
}

export default card

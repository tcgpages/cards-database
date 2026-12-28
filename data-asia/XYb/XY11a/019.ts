import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ブロスター" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "ハサミの 後ろの ノズルから 水を 噴き出す 推進力で ６０ノットの スピードで 進む。" },
	stage: "Stage1",
	evolveFrom: { ja: "ウデッポウ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "メガブースト" },
			effect: { ja: "自分の手札から特殊エネルギーを1枚選び、自分のM進化ポケモンにつける。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "クラブハンマー" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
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
				cardmarket: 562637,
				tcgplayer: 603212,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562637,
				tcgplayer: 603212,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [693],
}

export default card

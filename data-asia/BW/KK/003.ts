import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "甲羅の ロケット砲から 吹き出す 水流は 分厚い 鉄板も 一発で 貫く 破壊力。" },
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ばくりゅう" },
			effect: { ja: "自分の手札から水エネルギーを1枚選び、自分のポケモンにつける。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている水エネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567496 },
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 604728 },
		},
	],
	rarity: "None",
	dexId: [9],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../BGS"

const card: Card = {
	set: Set,
	name: { ja: "コータス" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "甲羅の 中で 石炭を 燃やし エネルギーに している。 ピンチのときは 黒い ススを 吹き出す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおをまとう" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュから炎エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604901,
				cardmarket: 569311,
			},
		},
	],
	rarity: "None",
	dexId: [324],
}

export default card

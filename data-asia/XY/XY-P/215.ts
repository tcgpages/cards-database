import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "レックウザ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 120,
	types: ["Dragon"],

	description: { ja: "はるか 上空の オゾン層の 中を 飛んでいるため  最近まで 姿を 見た 者は いなかった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "デュアルクロー" },
			damage: "20×",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "ドラゴンブラスト" },
			damage: 120,
			cost: ["Fire", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーと雷エネルギーを、それぞれ1個ずつ選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602119,
				cardmarket: 553788,
			},
		},
	],
	rarity: "Promo",
	dexId: [384],
}

export default card

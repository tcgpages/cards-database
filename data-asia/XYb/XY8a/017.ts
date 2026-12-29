import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ヒヤッキー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "水が きれいな 場所を 好む。 頭に ためこんだ 水が減ると 尻尾から 吸いあげて 補給。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒヤップ" },

	attacks: [
		{
			name: { ja: "グリ−ントス" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから草エネルギーを3枚選び、相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ハンドスリング" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の手札の枚数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563335,
				tcgplayer: 604042,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563335 },
		},
	],
	rarity: "Common",
	dexId: [516],
}

export default card

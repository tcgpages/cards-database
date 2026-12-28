import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ビーダル" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "鋭い 前歯で 削り取った 木の枝や 根っこを 積み上げて 水辺に せっせと 巣を 作る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビッパ" },

	attacks: [
		{
			name: { ja: "にどずつき" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "ヒプノヘッド" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、30ダメージを追加してよい。その場合、このポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564478,
				tcgplayer: 603146,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564478,
				tcgplayer: 603146,
			},
		},
	],
	rarity: "Common",
	dexId: [400],
}

export default card

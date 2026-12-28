import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "サンダース" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "感情が たかぶると 電気を 帯びて  真っ直ぐになった 体毛を 何本も 飛ばす。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "エレキガン" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "のぞむなら、このポケモンについている雷エネルギーを1個選び、トラッシュしてよい。その場合、40ダメージを追加。" },
		},
		{
			name: { ja: "ミサイルばり" },
			damage: "40×",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569257,
				tcgplayer: 601392,
			},
		},
	],
	rarity: "Common",
	dexId: [135],
}

export default card

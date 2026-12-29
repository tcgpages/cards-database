import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ランクルス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "発揮した サイコパワーを 使い 特殊な 液体で つくられた 腕を 操り 岩を 砕く。" },
	stage: "Stage2",
	evolveFrom: { ja: "ダブラン" },

	attacks: [
		{
			name: { ja: "バリアアタック" },
			damage: 30,
			cost: ["Psychic"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-30」される。" },
		},
		{
			name: { ja: "テレキノーブル" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567548,
				tcgplayer: 602764,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567548,
				tcgplayer: 602764,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [579],
}

export default card

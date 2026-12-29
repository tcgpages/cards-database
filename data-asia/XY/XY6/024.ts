import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ネイティ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "普段は 地上で エサを 探すが ごくたまに 木の枝に 飛び乗って 木の芽を ついばんだりする。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）プラス" },
			effect: { ja: "このポケモンが、ワザのダメージで相手のポケモンをきぜつさせたなら、サイドを1枚多くとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコウェーブ" },
			damage: "10×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563633,
				tcgplayer: 603848,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563633,
				tcgplayer: 603848,
			},
		},
	],
	rarity: "Common",
	dexId: [177],
}

export default card

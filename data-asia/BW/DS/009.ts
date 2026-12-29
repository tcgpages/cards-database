import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ラティアス" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 100,
	types: ["Dragon"],

	description: { ja: "光を 屈折させる 羽毛で 全身を 包み込み 姿を 見えなくする 能力を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エネアシスト" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
		{
			name: { ja: "スカイゲイン" },
			damage: 40,
			cost: ["Fire", "Psychic"],
			effect: { ja: "自分のベンチに「ラティオス」がいるなら、このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569196,
				tcgplayer: 602831,
			},
		},
	],
	rarity: "None",
	dexId: [380],
}

export default card

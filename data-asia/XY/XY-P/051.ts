import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Fairy"],

	description: { ja: "永遠の 命を 分け与えると 言われている。 樹木の 姿で １０００年 眠り 復活する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "オーロラゲイン" },
			damage: 50,
			cost: ["Fairy", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンの弱点はなくなる。" },
		},
		{
			name: { ja: "せいめいのひかり" },
			damage: "80+",
			cost: ["Fairy", "Fairy", "Colorless", "Colorless"],
			effect: { ja: "相手の場に「イベルタル（EXをふくむ）」がいるなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cracked-ice",
			thirdParty: {
				tcgplayer: 601956,
				cardmarket: 552954,
			},
		},
	],
	rarity: "Promo",
	dexId: [716],
}

export default card

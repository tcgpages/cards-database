import { Card } from "../../../interfaces"
import Set from "../KK"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "お腹の 袋で 子育てをする。 安全な ときだけ 子供を 袋から 出して 遊ばせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "れんぞくパンチ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604734,
				cardmarket: 567500,
			},
		},
	],
	rarity: "None",
	dexId: [115],
}

export default card

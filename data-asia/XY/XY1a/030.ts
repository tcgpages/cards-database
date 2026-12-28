import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ルナトーン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "満月の 夜になると 活発に 活動するため 月の 満ち欠けと 関係していると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
		{
			name: { ja: "ムーンフォース" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-20」される。" },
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
				cardmarket: 564520,
				tcgplayer: 603108,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564520,
				tcgplayer: 603108,
			},
		},
	],
	rarity: "Common",
	dexId: [337],
}

export default card

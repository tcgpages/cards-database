import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ブースター" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Fire"],

	description: { ja: "体内に 炎袋があり 深く 息を 吸いこんだあと １７００度の 火を 吐く。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "フレアエフェクト" },
			effect: { ja: "このポケモンがいるかぎり、自分の1進化ポケモン全員は、もとのタイプに加え炎タイプも持つ。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヒートブレス" },
			damage: "60+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563525,
				tcgplayer: 603919,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563525,
				tcgplayer: 603919,
			},
		},
	],
	rarity: "Common",
	dexId: [136],
}

export default card

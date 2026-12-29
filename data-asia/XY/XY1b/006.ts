import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "イルミーゼ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "甘い 香りで バルビートを 誘導して ２００ 以上の 模様を 夜空に 描く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フェロモーション" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から草ポケモンを1枚選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564433,
				tcgplayer: 603171,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564433,
				tcgplayer: 603171,
			},
		},
	],
	rarity: "Common",
	dexId: [314],
}

export default card

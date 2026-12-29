import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "イルミーゼ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "甘い 香りで バルビートを 誘導して 夜空に 光の サインを 描く。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てだすけ" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から基本エネルギーを1枚選び、自分のベンチポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ぐるぐるサイン" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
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
				cardmarket: 563844,
				tcgplayer: 603673,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563844 },
		},
	],
	rarity: "Common",
	dexId: [314],
}

export default card

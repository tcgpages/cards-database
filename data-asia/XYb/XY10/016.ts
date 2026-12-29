import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "オムスター" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "一度 巻きついたら 絶対に 離れない。 鋭い キバで 獲物を 引き裂くように 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "オムナイト" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふくげんビーム" },
			effect: { ja: "自分の山札から、復元ポケモンを1枚選び、ベンチに出す。そして山札を切る。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "かいてんアタック" },
			damage: 60,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562958,
				tcgplayer: 602900,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562958 },
		},
	],
	rarity: "Uncommon",
	dexId: [139],
}

export default card

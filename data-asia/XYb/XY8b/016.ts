import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "スターミー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "体の 中心にある 赤いコアから 夜空に 向かって ナゾの 電波を 発信している。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトデマン" },

	attacks: [
		{
			name: { ja: "しんかいのうず" },
			cost: ["Water"],
			effect: { ja: "自分の手札をすべて山札にもどし、山札を切る。その後、山札を7枚引く。" },
		},
		{
			name: { ja: "イーブンバインド" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "自分のベンチポケモンと相手のベンチポケモンが同じ数なら、相手のバトルポケモンをマヒにする。" },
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
				cardmarket: 563399,
				tcgplayer: 604121,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563399 },
		},
	],
	rarity: "Common",
	dexId: [121],
}

export default card

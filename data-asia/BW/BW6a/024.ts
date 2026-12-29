import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "ゼブライカ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "激しい 気性の 持ち主。 荒ぶると たてがみから 雷を 四方八方に 放電する。" },
	stage: "Stage1",
	evolveFrom: { ja: "シママ" },

	attacks: [
		{
			name: { ja: "ニトロチャージ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "かみなり" },
			damage: 90,
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568583,
				tcgplayer: 601586,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568583,
				tcgplayer: 601586,
			},
		},
	],
	rarity: "Rare",
	dexId: [523],
}

export default card

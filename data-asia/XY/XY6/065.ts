import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ハトーボー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "世界の どこに いても 自分の 巣の 場所は わかるので トレーナーとも はぐれたりしない。" },
	stage: "Stage1",
	evolveFrom: { ja: "マメパト" },

	attacks: [
		{
			name: { ja: "そらをとぶ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563674,
				tcgplayer: 603881,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563674,
				tcgplayer: 603881,
			},
		},
	],
	rarity: "Common",
	dexId: [520],
}

export default card

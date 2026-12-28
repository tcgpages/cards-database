import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "ゴルダック" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "手のひらが 水かきに なっていて 泳ぐのが 得意。 湖などで 優雅な 姿が 見かけられる。" },
	stage: "Stage1",
	evolveFrom: { ja: "コダック" },

	attacks: [
		{
			name: { ja: "くつがえす" },
			damage: 20,
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ハイドロスプラッシュ" },
			damage: 70,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563238,
				tcgplayer: 605368,
			},
		},
	],
	rarity: "None",
	dexId: [55],
}

export default card

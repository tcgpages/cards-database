import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "エレザード" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "エリマキを 広げて 発電する。 エレザード １匹で 高層ビルで 必要な 電気を 作れるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "エリキテル" },

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 30,
			cost: ["Lightning"],
		},
		{
			name: { ja: "パラボラスパーク" },
			damage: "30×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分の場のポケモンについている雷エネルギーを好きなだけトラッシュし、トラッシュしたエネルギーの枚数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563987,
				tcgplayer: 603583,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563987 },
		},
	],
	rarity: "Rare",
	dexId: [695],
}

export default card

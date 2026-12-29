import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "レントラー" },
	illustrator: "Hitoshi Ariga",
	category: "Pokemon",
	hp: 140,
	types: ["Lightning"],

	description: { ja: "瞳が 金色に 光るとき 壁の 向こうに 隠れている 獲物を 見つけることが できる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ルクシオ" },

	attacks: [
		{
			name: { ja: "スナイプファング" },
			damage: 40,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "相手の手札を見て、その中のトレーナーズを1枚選び、トラッシュする。" },
		},
		{
			name: { ja: "ワイルドボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564332,
				tcgplayer: 603370,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564332 },
		},
	],
	rarity: "Uncommon",
	dexId: [405],
}

export default card

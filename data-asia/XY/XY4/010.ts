import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ファイアロー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "激しい 戦いで 興奮すると 全身の 羽毛の すきまから 火の粉を 噴き出して 飛行する。" },
	stage: "Stage2",
	evolveFrom: { ja: "ヒノヤコマ" },

	attacks: [
		{
			name: { ja: "アクロバット" },
			damage: "30+",
			cost: ["Fire"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージを追加。" },
		},
		{
			name: { ja: "ジェットシュート" },
			damage: 120,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「+40」される。" },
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
				cardmarket: 563968,
				tcgplayer: 603629,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563968 },
		},
	],
	rarity: "Uncommon",
	dexId: [663],
}

export default card

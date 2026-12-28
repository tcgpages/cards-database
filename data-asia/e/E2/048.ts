import type { LegacyJapaneseCard as Card } from "../../../meta/japanese"
import Set from "../E2"

const card: Card = {
	set: Set,
	name: {
		ja: "ニドキング",
	},

	rarity: "Rare",
	category: "Pokemon",
	dexId: [34],
	hp: 110,
	types: ["Fighting"],
	stage: "Stage2",

	abilities: [
		{
			name: {
				ja: "だいちのいかり",
			},
			effect: {
				ja: "ターン中に（攻撃の前に）</em> </em>、nidkingがアクティブなポクモンである場合、コインをひっくり返すことができます。頭の場合は、相手のベンチポクモンのそれぞれにダメージカウンターを置きます。ニドキングが特別な状態の影響を受ける場合、このパワーは使用できません。",
			},
			type: "Poke-POWER",
		}],

	attacks: [
		{
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			name: {
				ja: "巨大なホーン",
			},
			effect: {
				ja: "コインをひっくり返します。ヘッドの場合、この攻撃は50ダメージに加えて30ダメージを与えます。",
			},
		},
	],

	retreat: 3,

	variants: [
		{
			type: "normal",
		},
		{
			type: "normal",
			stamp: ["1st edition"],
		},
	],
};

export default card

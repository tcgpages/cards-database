import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "サンダー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "雷雲の 中に いると 言われる 伝説の ポケモン。 雷を 自在に 操る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アサルトサンダー" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "この番、このポケモンがベンチからバトル場に出ていたなら、70ダメージ追加。このワザのダメージは弱点を計算しない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564854,
				tcgplayer: 596684,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [145],
}

export default card

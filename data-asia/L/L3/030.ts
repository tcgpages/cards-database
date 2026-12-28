import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "エレキブル" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "でんきを いっぱいに ためると 2ほんの ツノの あいだで はげしく あおじろい ひばなを ちらす。" },
	stage: "Stage1",
	evolveFrom: { ja: "エレブー" },

	attacks: [
		{
			name: { ja: "プラズマ" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュの雷エネルギーを1枚、このポケモンにつける。" },
		},
		{
			name: { ja: "サンダーシュート" },
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: { ja: "エネルギーがついている相手のポケモン全員に、それぞれ50ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668815,
				tcgplayer: 608406,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 668815 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668815 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668815 },
		},
	],
	rarity: "Holo Rare",
	dexId: [466],
}

export default card

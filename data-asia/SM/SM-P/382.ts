import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "リーフィア" },
	illustrator: "chibi",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "争いは 好まないが 仲間を 守るためならば シッポの 葉っぱを 尖らせ 刃に変えて 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "まんたんのかおり" },
			cost: ["Grass"],
			effect: { ja: "自分のベンチポケモン1匹のHPを、すべて回復する。" },
		},
		{
			name: { ja: "リーフブレード" },
			damage: "80+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598459,
				cardmarket: 471544,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [470],
}

export default card

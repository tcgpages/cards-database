import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "スカル団ごっこピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "たくさんの ピカチュウを 集め 発電所を 造る 計画が 最近 発表 された。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ワルぶる？" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンに悪エネルギーがついているなら、20ダメージ追加。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598090,
				cardmarket: 468419,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card

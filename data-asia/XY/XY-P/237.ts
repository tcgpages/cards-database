import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "テールナー" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "木の枝を 尻尾から 引き抜くとき 摩擦で 着火。 枝の 炎を 振って 仲間に 合図を 送る。" },
	stage: "Stage1",
	evolveFrom: { ja: "フォッコ" },

	attacks: [
		{
			name: { ja: "はかいび" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "メラメラリボン" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602141,
				cardmarket: 553898,
			},
		},
	],
	rarity: "Promo",
	dexId: [654],
}

export default card

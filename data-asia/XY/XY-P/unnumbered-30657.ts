import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "アブソルEX" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "あんこくのキバ" },
			damage: 20,
			cost: ["Darkness"],
			effect: { ja: "コインを1回投げオモテなら、相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
		{
			name: { ja: "ダークエッジ" },
			damage: 100,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-20」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [{ type: "holo" }],
	rarity: "Promo",
	dexId: [359],
}

export default card

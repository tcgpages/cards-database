import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドスごっこピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ほっぺたの 両側に 小さい 電気袋を 持つ。 ピンチのときに 放電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おこってみる" },
			damage: "10×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、このポケモンにのっているダメカンの数×10ダメージ。" },
		},
		{
			name: { ja: "10まんボルト" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602056,
				cardmarket: 553474,
			},
		},
	],
	rarity: "Promo",
	dexId: [130],
}

export default card

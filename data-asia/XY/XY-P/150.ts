import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "コイキングごっこピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "ほっぺたの 両側に 小さい 電気袋を 持つ。 ピンチのときに 放電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はねてみる" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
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

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602055,
				cardmarket: 553469,
			},
		},
	],
	rarity: "Promo",
	dexId: [129],
}

export default card

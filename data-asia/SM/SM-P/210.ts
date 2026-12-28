import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "紳士風のピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "電気を 溜める 性質。 時々 思い切り 放電 しないと ストレスを 感じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ニューオープン" },
			cost: ["Colorless"],
			effect: { ja: "おたがいのプレイヤーは、それぞれ山札を上から1枚とり、オモテを相手に見せてから、手札に加える。" },
		},
		{
			name: { ja: "ピカステッキ" },
			damage: "30+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [{ type: "holo" }],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [25],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "桜アフロのピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "電気を 溜める 性質。 時々 思い切り 放電 しないと ストレスを 感じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さくらさく" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージぶん、自分のポケモン1匹のHPを回復する。" },
		},
		{
			name: { ja: "ピカボルト" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598288,
				cardmarket: 469599,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [25],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒメグマ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "ミツをみつけると みかづきもようが かがやく。 あまいミツが しみこんだ てのひらを いつも なめている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うそなき" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、相手は手札から「グッズ」を出して使えず、このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608557,
				cardmarket: 566075,
			},
		},
	],
	rarity: "Promo",
	dexId: [216],
}

export default card

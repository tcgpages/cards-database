import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "団員ごっこピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "たくさんの ピカチュウを 集め 発電所を 造る 計画が 最近 発表 された。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ごたごた" },
			cost: ["Lightning", "Lightning"],
			effect: {
				ja: "コインを3回投げ、オモテの数×10ダメージを相手のポケモン全員に、ウラの数×10ダメージを自分のポケモン全員に、それぞれ与える。［ベンチは弱点・抵抗力を計算しない。］",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598091,
				cardmarket: 468424,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒノアラシ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Fire"],

	description: { ja: "おくびょうで いつも からだを まるめている。 おそわれると せなかの ほのおを もえあがらせ みをまもる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひばな" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "コインを1回投げウラなら、このポケモンについている炎エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608553,
				cardmarket: 566071,
			},
		},
	],
	rarity: "Promo",
	dexId: [155],
}

export default card

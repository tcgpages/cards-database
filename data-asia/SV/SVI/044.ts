import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ケンタロス" },
	illustrator: "Uninori",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "スタミナに あふれた 暴れん坊。 走りだすと たいあたりするまで どこまでも ひたすら 突き進む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はかいのつの" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761064,
				tcgplayer: 593406,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [128],
}

export default card

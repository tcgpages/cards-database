import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "ペロッパフ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Fairy"],

	description: { ja: "わたあめのような 甘くて ベタつく 白い 糸を 出して 相手を 絡め取り 動きを 封じる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ドレインキッス" },
			damage: 10,
			cost: ["Fairy"],
			effect: { ja: "このポケモンのHPを「10」回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564577,
				tcgplayer: 606217,
			},
		},
	],
	rarity: "None",
	dexId: [684],
}

export default card

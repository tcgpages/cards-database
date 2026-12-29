import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ザングース" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "何世代にも 渡って ハブネークと 戦ってきた。 鋭い ツメが 最大の 武器。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ざんこくなやいば" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンにのっているダメカンの数×10ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482094,
				tcgplayer: 594987,
			},
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [335],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SVOM"

const card: Card = {
	set: Set,
	name: { ja: "マリィのベロバー" },
	illustrator: "KEIICHIRO ITO",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "懐いた 相手に 意地悪するのは 負の 感情を 取り込まないと 自分も イライラしてしまうからだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "くすねる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "どつく" },
			damage: 10,
			cost: ["Darkness"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 812486,
				tcgplayer: 619258,
			},
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [859],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SO"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "kodama",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "エンテイが ほえると 世界の どこかの 火山が 噴火すると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ヒートダッシュ" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "のぞむなら、自分の手札から炎エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ほのおのキバ" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 681835 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [244],
}

export default card

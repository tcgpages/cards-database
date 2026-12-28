import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "エンテイ" },
	illustrator: "Yuri Umemura",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "ほえると かざんが ふんかする。 みなぎる ちからを おさえきれず みちという みちを かけめぐる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フレアドライブ" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュ。" },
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
				tcgplayer: 608598,
				cardmarket: 566199,
			},
		},
	],
	rarity: "Promo",
	dexId: [244],
}

export default card

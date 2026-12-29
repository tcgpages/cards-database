import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "SENZAKI MAKOTO",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "体から 発する 波動は 怖いとき 悲しいときに 強まり ピンチを 仲間に 伝える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735209 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [447],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "マクノシタ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "太い 木の幹に ぶつかって 体を 鍛える。 住処の そばは へし折られた 木が たくさんある。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はりて" },
			damage: 30,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568910 },
		},
	],
	rarity: "None",
	dexId: [296],
}

export default card

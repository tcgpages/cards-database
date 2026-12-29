import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ブイゼル" },
	illustrator: "aspara",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みちびく" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からサポートを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "かみつく" },
			damage: 10,
			cost: ["Water"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 735470 },
		},
	],
	regulationMark: "J",
	rarity: "Illustration rare",
	dexId: [418],
}

export default card

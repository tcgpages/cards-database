import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],

	description: { ja: "１日 １個だけ 木の実を 食べる。 空腹に 耐えることで 心が 研ぎ澄まされていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562749,
				tcgplayer: 605567,
			},
		},
	],
	rarity: "None",
	dexId: [307],
}

export default card

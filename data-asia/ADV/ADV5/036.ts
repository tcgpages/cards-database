import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ジーランス" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あくび" },
			damage: 10,
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784035,
				tcgplayer: 612513,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784035 },
		},
	],
	rarity: "Holo Rare",
	dexId: [369],
}

export default card

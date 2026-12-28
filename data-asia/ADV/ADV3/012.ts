import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "シードラ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "タッツー" },

	attacks: [
		{
			name: { ja: "エナジーキャノン" },
			damage: "20+",
			cost: ["Water"],
		},
		{
			name: { ja: "ウォーターアロー" },
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784332 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784332,
				tcgplayer: 612993,
			},
		},
	],
	rarity: "Rare",
	dexId: [117],
}

export default card

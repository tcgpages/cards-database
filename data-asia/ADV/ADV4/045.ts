import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のネンドール" },
	illustrator: "Zu-Ka",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic", "Darkness"],
	stage: "Stage1",
	evolveFrom: { ja: "マグマ団のヤジロン" },

	attacks: [
		{
			name: { ja: "ダークハンド" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784247 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784247,
				tcgplayer: 612837,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [344],
}

export default card

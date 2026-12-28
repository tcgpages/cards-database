import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "ホエルオーex" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 200,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ホエルコ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ふかくもぐる" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひきしお" },
			damage: "100-",
			cost: ["Water", "Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 5,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784395,
				tcgplayer: 613579,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784395 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [321],
}

export default card

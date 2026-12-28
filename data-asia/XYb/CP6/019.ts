import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ポニータ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "体が 軽く 足の 力が ものすごい。 １回の ジャンプで 東京タワーも 飛び越える。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 30,
			cost: ["Fire", "Fire"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562475,
				tcgplayer: 606150,
			},
		},
	],
	rarity: "Common",
	dexId: [77],
}

export default card

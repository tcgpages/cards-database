import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ミニリュウ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 40,
	types: ["Dragon"],

	description: { ja: "目撃者が 少ないために 幻のポケモンと 呼ばれていた。 脱皮した 皮が 見つかっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まきつく" },
			damage: 20,
			cost: ["Grass", "Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Dragon", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569188,
				tcgplayer: 602824,
			},
		},
	],
	rarity: "None",
	dexId: [147],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../DS"

const card: Card = {
	set: Set,
	name: { ja: "ミニリュウ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 40,
	types: ["Dragon"],

	description: { ja: "目撃者が 少ないために 幻のポケモンと 呼ばれていた。 脱皮した 皮が 見つかっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みつめる" },
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "しっぽではたく" },
			damage: 10,
			cost: ["Lightning"],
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
				cardmarket: 569189,
				tcgplayer: 602825,
			},
		},
	],
	rarity: "None",
	dexId: [147],
}

export default card

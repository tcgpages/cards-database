import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "コンパン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "ちいさな めが たくさん あつまって おおきな めに なっている。 よるになると あかりに あつまる。" },
	stage: "Basic",
	level: 25,

	attacks: [
		{
			name: { ja: "しびれごな" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "シグナルビーム" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698772,
				tcgplayer: 605993,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698772,
				tcgplayer: 605993,
			},
		},
	],
	rarity: "Common",
	dexId: [48],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "プルリル" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "獲物を 毒で しびれさせて ８０００メートルの 深海に あるという 住処に 連れていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Water"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563978,
				tcgplayer: 603568,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563978,
				tcgplayer: 603568,
			},
		},
	],
	rarity: "Common",
	dexId: [592],
}

export default card

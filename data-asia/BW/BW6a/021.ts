import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "プルリル" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "ベールの ような 手足を 巻きつけ しびれさせると ８０００メートルの 深海に 連れこんで 殺すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 40,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568561,
				tcgplayer: 601555,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568561,
				tcgplayer: 601555,
			},
		},
	],
	rarity: "Common",
	dexId: [592],
}

export default card

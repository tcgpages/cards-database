import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ミニリュウ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "もくげきしゃが すくないために まぼろしのポケモンと よばれていた。 だっぴした かわが みつかっている。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "たたきつける" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698500,
				tcgplayer: 606897,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698500,
				tcgplayer: 606897,
			},
		},
	],
	rarity: "Common",
	dexId: [147],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "キングドラex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 150,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "シードラ" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "りゅうのいでんし" },
			cost: ["Water"],
		},
		{
			name: { ja: "ハイドロキャノン" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784335,
				tcgplayer: 613003,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784335,
				tcgplayer: 613003,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [230],
}

export default card

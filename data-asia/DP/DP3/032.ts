import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "シェルダー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "2まいの カラを あけしめすることで うしろむきに およぐ。どんなときでも おおきな ベロは だしっぱなし。" },
	stage: "Basic",
	level: 10,

	attacks: [
		{
			name: { ja: "からでやすむ" },
			cost: ["Colorless"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "ベロではたく" },
			damage: 20,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698800,
				tcgplayer: 605969,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698800,
				tcgplayer: 605969,
			},
		},
	],
	rarity: "Common",
	dexId: [90],
}

export default card

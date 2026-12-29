import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "マイナン" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Lightning"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エール" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモン全員のダメージカウンターを、それぞれ1個ずつとりのぞく。" },
		},
		{
			name: { ja: "ポイントショート" },
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784347,
				tcgplayer: 612984,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784347,
				tcgplayer: 612984,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [312],
}

export default card

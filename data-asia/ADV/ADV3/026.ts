import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "プラスル" },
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
			name: { ja: "パラレルショート" },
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
				cardmarket: 784346,
				tcgplayer: 612985,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784346,
				tcgplayer: 612985,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [311],
}

export default card

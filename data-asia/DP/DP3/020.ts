import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ヒトカゲ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 50,
	types: ["Fire"],

	description: { ja: "ヒトカゲの しっぽの ほのおは いのちの ともしび。げんきな ときは ほのおも ちからづよく もえあがる。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 10,
			cost: [],
		},
		{
			name: { ja: "ひのたま" },
			damage: 20,
			cost: ["Fire", "Fire"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698788,
				tcgplayer: 605897,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698788,
				tcgplayer: 605897,
			},
		},
	],
	rarity: "Common",
	dexId: [4],
}

export default card

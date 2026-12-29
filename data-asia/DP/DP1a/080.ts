import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "スカンプー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "おしりから きょうれつに くさい えきたいを とばして みを まもる。においは 24じかん きえない。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひどいガス" },
			damage: 10,
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699381,
				tcgplayer: 605659,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699381,
				tcgplayer: 605659,
			},
		},
	],
	rarity: "Common",
	dexId: [434],
}

export default card

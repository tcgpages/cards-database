import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "エビワラー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "プロボクサーの 魂が のり移っている。 パンチのスピードは 新幹線よりも 速い。" },
	stage: "Basic",
	level: 33,

	attacks: [
		{
			name: { ja: "ジャブ" },
			damage: 30,
			cost: ["Fighting"],
		},
		{
			name: { ja: "スペシャルパンチ" },
			damage: 90,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562516,
				tcgplayer: 606112,
			},
		},
	],
	rarity: "Rare",
	dexId: [107],
}

export default card

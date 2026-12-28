import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "キノココ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "きれいなお花と一緒に映ったら わたし 少しだけ かわいく 見えるかな。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なやみのタネ" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563117,
				tcgplayer: 605474,
			},
		},
	],
	rarity: "Common",
	dexId: [285],
}

export default card

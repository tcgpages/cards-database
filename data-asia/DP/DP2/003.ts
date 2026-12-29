import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "タマタマ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "テレパシーで かいわをしているため タマタマを ひきはなそうとしても すぐに あつまって 6ぴきになる。" },
	stage: "Basic",
	level: 12,

	attacks: [
		{
			name: { ja: "ちょくげきだま" },
			cost: ["Grass"],
			effect: { ja: "自分のエネルギーの数ぶんコインを投げ、オモテ×10ダメージを、相手のポケモン1匹に与える。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698997,
				tcgplayer: 605783,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698997,
				tcgplayer: 605783,
			},
		},
	],
	rarity: "Common",
	dexId: [102],
}

export default card

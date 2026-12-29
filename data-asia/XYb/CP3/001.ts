import { Card } from "../../../interfaces"
import Set from "../CP3"

const card: Card = {
	set: Set,
	name: { ja: "チコリータ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "かけっこ きのぼり かくれんぼ！ だいすきな いちにちが はじまるよ！" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はしゃぐ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "つるのムチ" },
			damage: 20,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563116,
				tcgplayer: 605456,
			},
		},
	],
	rarity: "Common",
	dexId: [152],
}

export default card

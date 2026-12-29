import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "あたまの ツノで ひとの きもちを かんじとる。あかるい きぶんの ひとの まえに あらわれるという。" },
	stage: "Basic",
	level: 13,

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "あやしいひかり" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698841,
				tcgplayer: 605960,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698841,
				tcgplayer: 605960,
			},
		},
	],
	rarity: "Common",
	dexId: [280],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../BW9"

const card: Card = {
	set: Set,
	name: { ja: "ユクシー" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "ユクシーが 飛び回ったことで 人々に 物事を 解決する 知恵 というものが 生まれた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "サイコパワー" },
			cost: ["Psychic"],
			effect: { ja: "ダメカン3個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567540,
				tcgplayer: 602783,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 567540,
				tcgplayer: 602783,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [480],
}

export default card

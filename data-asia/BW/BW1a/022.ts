import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ムンナ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "ムンナに 夢を 食べられてしまうと 夢の 内容を 忘れてしまう。 つねに 空中に 浮かんでいる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "さいみんじゅつ" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "ゆめくい" },
			damage: 60,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンがねむりでないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570012,
				tcgplayer: 600815,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570012,
				tcgplayer: 600815,
			},
		},
	],
	rarity: "Common",
	dexId: [517],
}

export default card

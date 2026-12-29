import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "フワライド" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "昼間は 寝ぼけて 浮かんでいるが 夕方 大群で 飛んでいく。 行先は だれも 知らない。" },
	stage: "Stage1",
	evolveFrom: { ja: "フワンテ" },

	attacks: [
		{
			name: { ja: "ぶきみなねんぱ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "はじけるのろい" },
			cost: ["Psychic", "Psychic"],
			effect: { ja: "このポケモンについているエネルギーを2個トラッシュし、ダメカン8個を、相手のポケモンに好きなようにのせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562642,
				tcgplayer: 603217,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562642 },
		},
	],
	rarity: "Uncommon",
	dexId: [426],
}

export default card

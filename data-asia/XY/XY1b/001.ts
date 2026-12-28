import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ビードル" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "森や 草地に 多く 生息。 頭の 先に ５センチぐらいの 小さく 鋭い 毒針を持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はっぱをたべる" },
			damage: "10+",
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンが草タイプなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564428,
				tcgplayer: 603200,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564428,
				tcgplayer: 603200,
			},
		},
	],
	rarity: "Common",
	dexId: [13],
}

export default card

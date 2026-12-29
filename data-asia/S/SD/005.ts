import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ヘラクロス" },
	illustrator: "otumami",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "甘いミツを 求め 森の 中を 探しまわる。 怪力は 自慢だが 飛ぶのは あまり 得意では ない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つきとばす" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "かいりきホーン" },
			damage: 110,
			cost: ["Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481729,
				tcgplayer: 594912,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [214],
}

export default card

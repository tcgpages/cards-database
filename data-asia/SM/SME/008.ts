import { Card } from "../../../interfaces"
import Set from "../SME"

const card: Card = {
	set: Set,
	name: { ja: "パッチール" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "フラフラ おぼつかない 足取りだが パッチール自体は 真っ直ぐに 歩いている つもりだよ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "フラフラパンチ" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 565079,
				tcgplayer: 599050,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [327],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "ヤドンの尻尾を 干したあと 塩水で 煮込んだ 料理は アローラの 家庭の 味。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "あくび" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598330,
				cardmarket: 469824,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [79],
}

export default card

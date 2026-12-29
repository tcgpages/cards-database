import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "スナヘビ" },
	illustrator: "Misa Tsutsui",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "鼻の 穴から 砂を 噴射。 敵の 目を くらました 隙に 地中に 潜って 身を 隠す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなかけ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481969,
				tcgplayer: 594962,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [843],
}

export default card

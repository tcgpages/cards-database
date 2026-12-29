import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "すりかえ" },
			cost: [],
			effect: {
				ja: "相手のポケモンについている「ポケモンのどうぐ」を1枚、相手の別のポケモンにつけ替える。（すでに「ポケモンのどうぐ」がついているポケモンには、つけ替えられない。また、どちらかのポケモンが、ワザの効果を受けない状態なら、このワザは失敗。）",
			},
		},
		{
			name: { ja: "はばたく" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677613,
				tcgplayer: 607385,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677613,
				tcgplayer: 607385,
			},
		},
	],
	rarity: "Common",
	dexId: [198],
}

export default card

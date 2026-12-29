import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモFB" },
	illustrator: "Motofumi Fujiwara",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",
	level: 50,

	attacks: [
		{
			name: { ja: "さそってこがす" },
			cost: ["Fire"],
			effect: { ja: "相手のベンチポケモンを1匹選び、相手のバトルポケモンと入れ替える。その後、新しく出てきたポケモンをやけどにする。" },
		},
		{
			name: { ja: "ベイパーキック" },
			damage: "30+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手の場に水ポケモンがいるなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677549,
				tcgplayer: 607400,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677549 },
		},
	],
	rarity: "Holo Rare",
	dexId: [257],
	suffix: "SP",
}

export default card

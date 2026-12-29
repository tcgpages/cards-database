import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ヤミカラス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "よるに その すがたを みかけると ふきつな できごとが おきると しんじられている ポケモン。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "むれる" },
			cost: [],
			effect: { ja: "自分の山札の「ヤミカラス」を1枚、自分のベンチに出す。その後、山札を切る。" },
		},
		{
			name: { ja: "むれにかくれる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分を自分のベンチポケモンと入れ替える。" },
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
				cardmarket: 699096,
				tcgplayer: 605777,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699096,
				tcgplayer: 605777,
			},
		},
	],
	rarity: "Common",
	dexId: [198],
}

export default card

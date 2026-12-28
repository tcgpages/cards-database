import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "スカッドジャブ" },
			damage: 30,
			cost: ["Fighting"],
			effect: { ja: "このワザのダメージは抵抗力の計算をしない。" },
		},
		{
			name: { ja: "スクリューブロー" },
			damage: 60,
			cost: ["Fighting", "Fighting"],
			effect: { ja: "のぞむなら、自分の手札が6枚になるように、山札を引いてよい。" },
		},
		{
			name: { ja: "サマーソルトハイ" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564107,
				tcgplayer: 603495,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564107 },
		},
	],
	rarity: "Double rare",
	dexId: [448],
}

export default card

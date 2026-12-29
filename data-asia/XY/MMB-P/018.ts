import { Card } from "../../../interfaces"
import Set from "../MMB-P"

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
			type: "normal",
			thirdParty: {
				cardmarket: 792444,
				tcgplayer: 606411,
			},
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ニャース" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "高いプライドを 傷つけられたり 額の 小判を 汚されると 狂ったような ヒステリーを 起こす。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "おはらいばこ" },
			effect: { ja: "自分の番に1回使える。自分の手札にある「あとだしハンマー」を、1枚トラッシュする。その後、山札を2枚引く。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: [],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598332,
				cardmarket: 469834,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [52],
}

export default card

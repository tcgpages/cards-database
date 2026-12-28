import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "2019 Pikachu Project",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "コピーが 本物よりも 強いことを 証明するため ミュウツーの 手によって 生み出された。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "たけるとうき" },
			effect: { ja: "自分の番に1回使える。このポケモンにダメカンを2個のせる。その後、自分の山札にある炎エネルギーを2枚まで、このポケモンにつける。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "れんぞくブレイズボール" },
			damage: "30+",
			cost: ["Fire", "Fire"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュし、その枚数×50ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598443,
				cardmarket: 471464,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [6],
}

export default card

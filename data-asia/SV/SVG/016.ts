import { Card } from "../../../interfaces"
import Set from "../SVG"

const card: Card = {
	set: Set,
	name: { ja: "カメックスex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 330,
	types: ["Water"],
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "かたいこうら" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ツインカノン" },
			damage: "140×",
			cost: ["Water", "Water"],
			effect: { ja: "自分の手札から「基本水エネルギー」を2枚までトラッシュし、その枚数×140ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744979,
				tcgplayer: 589021,
			},
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [9],
}

export default card

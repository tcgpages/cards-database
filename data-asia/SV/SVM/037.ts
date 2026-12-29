import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "カイオーガex" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 230,
	types: ["Water"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "うねるなみ" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、相手のバトルポケモンをベンチポケモンと入れ替える。［バトル場に出すポケモンは相手が選ぶ。］" },
		},
		{
			name: { ja: "タイダルサージ" },
			damage: 230,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801264,
				tcgplayer: 630191,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [382],
}

export default card

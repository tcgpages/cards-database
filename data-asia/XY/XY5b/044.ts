import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "サメハダーEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "つけねらう" },
			cost: ["Darkness", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。その後、新しく出てきたポケモンに30ダメージ。" },
		},
		{
			name: { ja: "ギザギザファング" },
			damage: 100,
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。その後、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563798,
				tcgplayer: 603782,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563798,
				tcgplayer: 603782,
			},
		},
	],
	rarity: "Double rare",
	dexId: [319],
}

export default card

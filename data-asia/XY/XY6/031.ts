import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "メガエルレイドEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Psychic"],
	stage: "MEGA",
	evolveFrom: { ja: "エルレイドEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ムドウブレード" },
			damage: 110,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "ダメカンがのっている相手のベンチポケモン全員にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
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
				cardmarket: 563640,
				tcgplayer: 603831,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563640,
				tcgplayer: 603831,
			},
		},
	],
	rarity: "Double rare",
	dexId: [475],
}

export default card

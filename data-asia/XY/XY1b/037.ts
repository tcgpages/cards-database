import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "イベルタルEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Darkness"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "イビルボール" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "おたがいのバトルポケモンについているエネルギーの数×20ダメージを追加。" },
		},
		{
			name: { ja: "サイクロンY" },
			damage: 90,
			cost: ["Darkness", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、ベンチポケモンにつけ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564464,
				tcgplayer: 603203,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564464 },
		},
	],
	rarity: "Double rare",
	dexId: [717],
}

export default card

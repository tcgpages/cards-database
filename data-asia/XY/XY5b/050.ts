import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ライフリープ" },
			damage: 20,
			cost: ["Fairy"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
		{
			name: { ja: "かがやくかぜ" },
			damage: 100,
			cost: ["Fairy", "Fairy", "Fairy"],
			effect: { ja: "次の相手の番、このポケモンの弱点はなくなる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563804,
				tcgplayer: 603751,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563804,
				tcgplayer: 603751,
			},
		},
	],
	rarity: "Double rare",
	dexId: [282],
}

export default card

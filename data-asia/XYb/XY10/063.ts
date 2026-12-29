import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "チルタリスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "パワフルゲイン" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "この番、このポケモンのHPを回復していたなら、60ダメージを追加し、このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "かがやくかぜ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンの弱点はなくなる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563005,
				tcgplayer: 602947,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563005 },
		},
	],
	rarity: "Double rare",
	dexId: [334],
}

export default card

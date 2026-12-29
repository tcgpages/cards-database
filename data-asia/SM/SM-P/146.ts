import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ロコン" },
	illustrator: "booota",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "毛並みや シッポが 美しいので 大人気。 成長に 連れ シッポは わかれて 増えていく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おちばあつめ" },
			cost: ["Fire"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 469249 },
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [37],
}

export default card

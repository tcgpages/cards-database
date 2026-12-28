import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "カビゴン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "満腹になると 指すら 動かすのが 面倒に なるので お腹に 乗っても 大丈夫。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルラリアット" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568916 },
		},
	],
	rarity: "None",
	dexId: [143],
}

export default card

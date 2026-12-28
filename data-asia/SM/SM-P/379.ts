import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ロコン" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "暑いときには ６本の 尻尾で 氷の礫を 作り あたりに ばらまいて 身体を 冷やす。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひみつのうらみち" },
			effect: { ja: "自分の場に妖ポケモンがいるなら、このポケモンのにげるためのエネルギーは、すべてなくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598456,
				cardmarket: 471529,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [37],
}

export default card

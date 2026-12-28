import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ジャラコ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Dragon"],

	description: { ja: "ウロコを 叩き 気持ちを 伝える。 ジャラコの 棲む 高山では 金属音が 木霊する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "てっぺき" },
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージを受けない。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598110,
				cardmarket: 468534,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [782],
}

export default card

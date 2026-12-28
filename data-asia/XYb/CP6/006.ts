import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Keiji Kinebuchi",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "大人の 体を つくるための 一時的な 状態。 自分では ほとんど 動けない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },
	level: 23,

	attacks: [
		{
			name: { ja: "かたまる" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-40」される。" },
		},
		{
			name: { ja: "どくのこな" },
			damage: 20,
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562462,
				tcgplayer: 606114,
			},
		},
	],
	rarity: "Common",
	dexId: [14],
}

export default card

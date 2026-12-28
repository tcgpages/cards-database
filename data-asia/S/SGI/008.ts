import { Card } from "../../../interfaces"
import Set from "../SGI"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "片方の 耳を いつも 丸めて いるのは 敵に 襲われた とき すぐに 反撃する ためだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどげり" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564265,
				tcgplayer: 593939,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [427],
}

export default card

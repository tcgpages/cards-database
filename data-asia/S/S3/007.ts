import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "フクスロー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "刃羽根 と 呼ばれる ナイフのような 羽根を 立て続けに 投げて 敵の 急所を 確実に つらぬく。" },
	stage: "Stage1",
	evolveFrom: { ja: "モクロー" },

	attacks: [
		{
			name: { ja: "はっぱカッター" },
			damage: 40,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568712 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [723],
}

export default card

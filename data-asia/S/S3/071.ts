import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ギギギアル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 150,
	types: ["Metal"],

	description: { ja: "棘の 先から 強い 電撃を 発射。 赤いコアに たくさんの エネルギーを 蓄えている。" },
	stage: "Stage2",
	evolveFrom: { ja: "ギギアル" },

	attacks: [
		{
			name: { ja: "ビーム" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "クロックワーク" },
			damage: 200,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチに「ギアル」「ギギアル」がいないなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568777 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [601],
}

export default card

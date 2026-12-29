import { Card } from "../../../interfaces"
import Set from "../S1a"

const card: Card = {
	set: Set,
	name: { ja: "ニダンギル" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "進化して 双子に なった。 刃を 擦り合わせて 鳴らす 金属音で 相手を 威嚇。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒトツキ" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "ダブルスラッシュ" },
			damage: "80×",
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570239 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [680],
}

export default card

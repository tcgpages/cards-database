import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "メタング" },
	illustrator: "Kazuma Koda",
	category: "Pokemon",
	hp: 100,
	types: ["Metal"],

	description: { ja: "高速で 空を 飛びまわり 獲物を 見つけると 鋭いツメで がっちり つかんで 離さないのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダンバル" },

	attacks: [
		{
			name: { ja: "メタルクロー" },
			damage: 30,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "マグネブラスト" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571953 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [375],
}

export default card

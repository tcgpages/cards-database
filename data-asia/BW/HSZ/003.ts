import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ジャノビー" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "地面を 滑るように 走る。 素早い 動きで 敵を まどわせ つるのムチで しとめるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツタージャ" },

	attacks: [
		{
			name: { ja: "つるのムチ" },
			damage: 20,
			cost: ["Grass"],
		},
		{
			name: { ja: "ダブルスラッシュ" },
			damage: "40×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568890 },
		},
	],
	rarity: "None",
	dexId: [496],
}

export default card

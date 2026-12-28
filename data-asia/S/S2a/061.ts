import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "アオガラス" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "足で 小石を つかんで 投げたり ロープを 敵に 巻きつけるなど 道具を あつかう 知恵を もつ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ココガラ" },

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 30,
			cost: ["Colorless"],
		},
		{
			name: { ja: "みだれづき" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570335 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [822],
}

export default card

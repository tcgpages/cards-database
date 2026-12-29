import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "ヌマクロー" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "ドロドロに ぬかるんだ 足場で 生活する うちに 鍛えられ 強靭な 足腰に なった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミズゴロウ" },

	attacks: [
		{
			name: { ja: "どろかけ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "がむしゃら" },
			damage: "40+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562706,
				tcgplayer: 605524,
			},
		},
	],
	rarity: "None",
	dexId: [259],
}

export default card

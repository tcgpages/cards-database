import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ルガルガン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "夕日を 浴び 特別な 進化を した ルガルガン。 もの静かだが 激しい 闘志を 秘めている。" },
	stage: "Stage1",
	evolveFrom: { ja: "イワンコ" },

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ストーンエッジ" },
			damage: "90+",
			cost: ["Fighting", "Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598228,
				cardmarket: 469274,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [745],
}

export default card

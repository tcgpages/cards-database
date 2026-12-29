import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "リングマ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "縄張りにある おいしい 木の実や 果物の なる 木 には ツメで 傷跡を つける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヒメグマ" },

	attacks: [
		{
			name: { ja: "おでかけびより" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュから「ヒメグマ」を1枚選び、ベンチに出す。その後、自分のトラッシュからエネルギーを1枚選び、そのポケモンにつける。" },
		},
		{
			name: { ja: "みだれひっかき" },
			damage: "50×",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567614,
				tcgplayer: 602863,
			},
		},
	],
	rarity: "Common",
	dexId: [217],
}

export default card

import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "ドードリオ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "めったに 見つからない 珍種。 ３つの 頭は 喜び 悲しみ 怒りの 感情を 表す。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドードー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "にげるサポート" },
			effect: { ja: "このポケモンがベンチにいるかぎり、自分のバトルポケモンのにげるために必要なエネルギーは、2個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "みだれづき" },
			damage: "40×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563076,
				tcgplayer: 605205,
			},
		},
	],
	rarity: "None",
	dexId: [85],
}

export default card

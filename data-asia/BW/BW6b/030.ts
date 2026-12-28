import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ココロモリ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "コンクリートも 壊せるほどの 強い 超音波を だすとき しっぽが 激しく 震える。" },
	stage: "Stage1",
	evolveFrom: { ja: "コロモリ" },

	attacks: [
		{
			name: { ja: "ジェットウーハー" },
			cost: ["Psychic"],
			effect: { ja: "このポケモンについている超エネルギーの数ぶん、相手の山札を上からトラッシュする。" },
		},
		{
			name: { ja: "アクロバット" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568477,
				tcgplayer: 601674,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568477,
				tcgplayer: 601674,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [528],
}

export default card

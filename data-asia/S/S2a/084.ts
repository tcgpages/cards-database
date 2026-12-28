import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ゴリランダー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Grass"],
	stage: "Stage2",
	evolveFrom: { ja: "バチンキー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ボルテージビート" },
			effect: { ja: "自分の番に1回使える。自分の山札から草エネルギーを2枚まで選び、自分のポケモン1匹につける。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぶちかます" },
			damage: 140,
			cost: ["Grass", "Grass", "Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 570358 },
		},
	],
	regulationMark: "D",
	rarity: "Secret Rare",
	dexId: [812],
}

export default card

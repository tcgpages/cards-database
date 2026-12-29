import { Card } from "../../../interfaces"
import Set from "../MEE"

const card: Card = {
	set: Set,
	name: { ja: "パーモット" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 150,
	types: ["Lightning"],

	description: { ja: "ふわふわの 体毛が バッテリー。 電気自動車と 同じ 量の 電気を 蓄えることができる。" },
	stage: "Stage2",
	evolveFrom: { ja: "パモット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "はつでんタッチ" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュから「基本雷エネルギー」を1枚選び、自分のポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "ビリリパンチ" },
			damage: 100,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709119 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [923],
}

export default card
